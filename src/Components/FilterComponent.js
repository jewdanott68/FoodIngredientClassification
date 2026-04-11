import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

// Styled Components
const NavbarContainer = styled.header`
  background-color: #333;
  color: white;
  padding: 0;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  max-width: 1200px;
  margin: 0 auto;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

const Logo = styled.img`
  height: 40px;
  margin-right: 10px;
`;

const LogoText = styled.span`
  font-size: 24px;
  font-weight: bold;
  letter-spacing: 1px;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
`;

const LanguageSelector = styled.div`
  display: flex;
  margin-right: 20px;
`;

const LangOption = styled.a`
  margin-left: 5px;
  opacity: ${props => props.active ? 1 : 0.6};
  transition: opacity 0.3s;
  
  &:hover {
    opacity: 1;
  }
`;

const LangFlag = styled.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
`;

const AuthButton = styled.a`
  background-color: #e6a717;
  color: white;
  padding: 8px 15px;
  border-radius: 20px;
  font-weight: bold;
  text-decoration: none;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #d69615;
  }
`;

const MainNav = styled.nav`
  background-color: #444;
`;

const NavList = styled.ul`
  display: flex;
  list-style-type: none;
  margin: 0;
  padding: 0;
  max-width: 1200px;
  margin: 0 auto;
`;

const NavItem = styled.li`
  position: relative;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  padding: 15px;
  display: block;
  transition: background-color 0.3s;
  
  &:hover, &.active {
    background-color: #555;
  }
`;

const DropdownIcon = styled.i`
  font-size: 12px;
  margin-left: 5px;
`;

const SearchContainer = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  padding: 10px 15px;
`;

const SearchInput = styled.input`
  padding: 8px 12px;
  border: none;
  border-radius: 20px;
  outline: none;
  width: 200px;
`;

const SearchButton = styled.button`
  background-color: #e6a717;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 8px 15px;
  margin-left: 5px;
  cursor: pointer;
  
  &:hover {
    background-color: #d69615;
  }
`;

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('th');
  const navigate = useNavigate();
  
  // จัดการการส่งแบบฟอร์มค้นหา
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };
  
  // เปลี่ยนภาษา
  const changeLanguage = (lang) => {
    setCurrentLanguage(lang);
    // ตรงนี้คุณอาจมีลอจิกเพิ่มเติมสำหรับการเปลี่ยนภาษาของเว็บไซต์
  };

  return (
    <NavbarContainer>
      <TopBar>
        <LogoContainer>
          <Logo src="/images/logo.png" alt="All Ticket Logo" />
          <LogoText>ALL TICKET</LogoText>
        </LogoContainer>
        
        <RightSection>
          <LanguageSelector>
            <LangOption href="#" active={currentLanguage === 'en'} onClick={() => changeLanguage('en')}>
              <LangFlag src="/images/en-flag.png" alt="English" />
            </LangOption>
            <LangOption href="#" active={currentLanguage === 'th'} onClick={() => changeLanguage('th')}>
              <LangFlag src="/images/th-flag.png" alt="Thai" />
            </LangOption>
          </LanguageSelector>
          
          <AuthButton href="/login">Register / Log In</AuthButton>
        </RightSection>
      </TopBar>
      
      <MainNav>
        <NavList>
          <NavItem>
            <NavLink to="/" className={location.pathname === '/' ? 'active' : ''}>
              Home
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/concerts" className={location.pathname.includes('/concerts') ? 'active' : ''}>
              Concert & Entertainment
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/sports">
              Sport & Gaming <DropdownIcon className="fas fa-chevron-down" />
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/transportation">
              Transportation <DropdownIcon className="fas fa-chevron-down" />
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/travel">
              Travel <DropdownIcon className="fas fa-chevron-down" />
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/education">
              Edutainment <DropdownIcon className="fas fa-chevron-down" />
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/shopping">
              Shopping <DropdownIcon className="fas fa-chevron-down" />
            </NavLink>
          </NavItem>
          
          <SearchContainer>
            <form onSubmit={handleSearch}>
              <SearchInput 
                type="text" 
                placeholder="ค้นหาคอนเสิร์ต..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <SearchButton type="submit">ค้นหา</SearchButton>
            </form>
          </SearchContainer>
        </NavList>
      </MainNav>
    </NavbarContainer>
  );
};

export default Navbar;