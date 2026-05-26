const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./database'); // Certifique-se de que este ficheiro exporta a ligação à BD
const bcrypt = require('bcrypt'); // Necessário para a segurança das senhas

const app = express();
const saltRounds = 10; // Força da criptografia

// Configurações do EJS e Pastas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares para capturar os dados do formulário perfeitamente
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/assets', express.static(path.join(__dirname, 'views', 'assets')));

// Configuração de Sessão
app.use(session({
    secret: 'clinica-secret-key',
    resave: false,
    saveUninitialized: true
}));

// --- ROTAS DE NAVEGAÇÃO (Páginas) ---
app.get('/', (req, res) => res.render('index', { usuario: req.session.usuario || null }));
app.get('/cadastro', (req, res) => res.render('cadastro', { usuario: req.session.usuario || null }));

// API para o agendamento saber quem está logado
app.get('/api/usuario-logado', (req, res) => {
    if (req.session && req.session.usuario) {
        res.json({ logado: true, nome: req.session.usuario.nome });
    } else {
        res.json({ logado: false });
    }
});

// ROTA DE AGENDAMENTOS
app.get('/agendamentos', (req, res) => {
    res.render('agendamentos', { usuario: req.session.usuario || null });
});

// EXEMPLO: Mude as linhas das outras páginas para enviar o objeto do usuário igual a esta linha:
app.get('/sobre', (req, res) => res.render('sobre', { usuario: req.session.usuario || null }));
app.get('/servicos', (req, res) => res.render('servicos', { usuario: req.session.usuario || null }));
app.get('/medicos', (req, res) => res.render('medicos', { usuario: req.session.usuario || null }));
app.get('/login', (req, res) => res.render('login', { usuario: req.session.usuario || null }));

// --- PROCESSAMENTO DE FORMULÁRIOS ---

// ROTA DE CADASTRO AJUSTADA PARA "/cadastrar" (Igual ao fetch do seu ejs)
app.post('/cadastrar', async (req, res) => {
    const { nome, email, telefone, cpf, senha } = req.body;

    // Garante que o servidor recebeu todos os campos preenchidos
    if (!nome || !email || !cpf || !senha) {
        return res.status(400).json({ success: false, message: 'Por favor, preencha todos os campos obrigatórios.' });
    }

    try {
        // Verifica se o e-mail já existe na tabela de usuários
        const [rows] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);
        if (rows.length > 0) {
            return res.status(400).json({ success: false, message: 'Este e-mail já está cadastrado.' });
        }

        // Criptografa a senha antes de salvar por segurança
        const hash = await bcrypt.hash(senha, saltRounds);

        // Insere os dados usando as colunas exatas do seu banco de dados
        const sql = "INSERT INTO usuarios (nome, email, telefone, cpf, senha) VALUES (?, ?, ?, ?, ?)";
        await db.query(sql, [nome, email, telefone, cpf, hash]);

        return res.json({ success: true, message: 'Usuário cadastrado com sucesso!' });
    } catch (err) {
        console.error("\n====== ERRO REAL DO BANCO DE DADOS ======");
        console.error(err);
        console.error("=========================================\n");
        return res.status(500).json({ success: false, message: 'Erro interno ao processar o cadastro.' });
    }
});

// ROTA DE LOGIN
app.post('/fazer-login', async (req, res) => {
    const { email, senha } = req.body;
    try {
        const [rows] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);
        if (rows.length === 0) {
            return res.status(401).json({ error: "E-mail ou senha incorretos." });
        }

        const usuario = rows[0];
        const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
        if (!senhaCorreta) {
            return res.status(401).json({ error: "E-mail ou senha incorretos." });
        }

        // --- NOVA BUSCA: Buscar as mensagens deste usuário específico ---
        const [mensagensRows] = await db.query(
            "SELECT u.id, u.nome AS nome_usuario, r.mensagem FROM usuarios u INNER JOIN resposta r ON u.id = r.usuarios_id WHERE r.usuarios_id = ?",
            [usuario.id]
        );

        // Mapeia o resultado para extrair apenas as strings de texto em um array limpo
        const mensagensUsuario = mensagensRows.map(r => r.mensagem);

        req.session.usuario = {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            resposta: mensagensUsuario
        };

        res.json({ success: true, nome: usuario.nome, mensagem: "Oi nicolas vc está doente" });
    } catch (err) {
        console.error("Erro ao fazer login:", err);
        res.status(500).json({ error: "Erro interno no servidor." });
    }
});
// ROTA PARA CONSULTAR HORÁRIOS DISPONÍVEIS NUMA DATA
app.get('/api/horarios-disponiveis', async (req, res) => {
    const { data } = req.query;

    if (!data) {
        return res.status(400).json({ success: false, message: "Data não informada." });
    }

    // Todos os horários possíveis da clínica
    const todosHorarios = [
        "08:00:00", "09:00:00", "10:00:00", "11:00:00", "12:00:00",
        "13:00:00", "14:00:00", "15:00:00", "16:00:00", "17:00:00", "18:00:00"
    ];

    try {
        // Busca os horários já agendados para a data selecionada
        const [rows] = await db.query(
            "SELECT horaria_consulta FROM agendamentos WHERE data_consulta = ?", 
            [data]
        );

        // Extrai apenas os valores dos horários ocupados em um array de strings
        const horariosOcupados = rows.map(row => row.horaria_consulta);

        // Filtra tirando da lista completa o que estiver ocupado
        const horariosLivres = todosHorarios.filter(horario => !horariosOcupados.includes(horario));

        return res.json({ success: true, horarios: horariosLivres });
    } catch (err) {
        console.error("Erro ao buscar horários:", err);
        return res.status(500).json({ success: false, message: "Erro interno no servidor." });
    }
});

// ROTA DE AGENDAMENTO ATUALIZADA
app.post('/agendar', async (req, res) => {
    if (!req.session || !req.session.usuario) {
        return res.status(401).json({ success: false, message: "Acesso negado. Faça login primeiro." });
    }

    // Adicionado 'horaria_consulta' que vem do select do formulário
    const { email, cpf, telefone, data, horaria_consulta, descricao } = req.body;
    
    try {
        // SQL ajustado para preencher a coluna correta 'horaria_consulta' demonstrada no banco
        const sql = "INSERT INTO agendamentos (email, cpf, telefone, data_consulta, horaria_consulta, descricao) VALUES (?, ?, ?, ?, ?, ?)";
        await db.query(sql, [email, cpf, telefone, data, horaria_consulta, descricao]);
        
        res.json({ success: true, message: 'Agendamento realizado com sucesso!' });
    } catch (err) {
        console.error("Erro ao gravar agendamento:", err);
        res.status(500).json({ success: false, message: "Erro ao processar agendamento no banco de dados." });
    }
});

// ROTA PARA LOGOUT
app.get('/sair', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Erro ao destruir sessão:", err);
        }
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

// ASSIM DEVE FICAR O FINAL DO SEU APP.JS:

// ROTA ATUALIZADA: VERIFICAR NOTIFICAÇÕES FILTRADAS PELO USUÁRIO LOGADO
app.get('/api/notificacoes', async (req, res) => {
    // 1. Verifica se existe um usuário realmente logado na sessão
    if (!req.session || !req.session.usuario) {
        return res.json({ success: true, notificacoes: [] }); // Retorna vazio se não estiver logado
    }

    const usuarioId = req.session.usuario.id;

    try {
        // 2. Filtra buscando apenas as respostas onde usuarios_id é igual ao ID do usuário logado
        const [rows] = await db.query(
            "SELECT id, mensagem FROM resposta WHERE usuarios_id = ? ORDER BY id DESC", 
            [usuarioId]
        );
        
        res.json({ success: true, notificacoes: rows });
    } catch (err) {
        console.error("Erro ao buscar notificações do usuário:", err);
        res.status(500).json({ success: false });
    }
});

// ROTA PARA MARCAR COMO LIDAS
app.post('/api/notificacoes/ler', async (req, res) => {
    try {
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
});

// Inicialização do Servidor (Este deve ser o ÚLTIMO bloco do arquivo)
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`  Servidor rodando com sucesso!`);
    console.log(`  http://localhost:${PORT}`);
    console.log(`==================================================\n`);
});