const styles = {
    footer: {
        backgroundColor: '#1a56db',
        color: '#ffffff',
        padding: '1rem 2rem',
        textAlign: 'center',
        marginTop: 'auto',
    },
    paragraph: {
        margin: '0.25rem 0',
        fontSize: '0.85rem',
    }
};

function Footer() {
    return (
        <footer style={styles.footer}>
            <p style={styles.paragraph}>EduPlan - Sistema de Gestao de Salas</p>
            <p style={styles.paragraph}>2025 - Todos os direitos reservados</p>
        </footer>
    );
}

export default Footer;