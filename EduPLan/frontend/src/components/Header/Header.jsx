import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styled from 'styled-components';

const StyledHeader = styled.header`
    background-color: #1a56db;
    color: #ffffff;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    position: sticky;
    top: 0;
    z-index: 100;
`;

const Logo = styled(Link)`
    color: #ffffff;
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: bold;
`;

const Nav = styled.nav`
    display: flex;
    gap: 1.5rem;
`;

const NavLink = styled(Link)`
    color: #ffffff;
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: background-color 0.2s;

    &:hover {
        background-color: rgba(255, 255, 255, 0.1);
        text-decoration: none;
    }
`;

const UserArea = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;

const UserTipo = styled.span`
    background-color: rgba(255, 255, 255, 0.2);
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.85rem;
    text-transform: capitalize;
`;

const LogoutButton = styled.button`
    background-color: #ffffff;
    color: #1a56db;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;

    &:hover {
        background-color: #f5f5f5;
    }
`;

function Header() {
    const { user, logout, isCoordenador } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <StyledHeader>
            <Logo to="/dashboard">EduPlan</Logo>

            <Nav>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/salas">Salas</NavLink>
                <NavLink to="/agendamentos">Agendamentos</NavLink>
                {isCoordenador() && (
                    <>
                        <NavLink to="/solicitacoes">Solicitacoes</NavLink>
                        <NavLink to="/itens">Itens</NavLink>
                        <NavLink to="/usuarios">Usuarios</NavLink>
                    </>
                )}
            </Nav>

            <UserArea>
                <span>{user?.nome}</span>
                <UserTipo>{user?.tipo}</UserTipo>
                <LogoutButton onClick={handleLogout}>Sair</LogoutButton>
            </UserArea>
        </StyledHeader>
    );
}

export default Header;