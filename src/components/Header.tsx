import bell_1 from '../assets/icons/bell_1.svg';
import First_Icon from '../assets/icons/First_Icon.svg';
import Logo from '../assets/icons/Logo.svg';

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 bg-white p-4 w-full shadow-[0px_4px_16px_0px_#00000014,0px_0px_16px_0px_#00000014]">
      <div className="max-w-[1632px] mx-auto justify-between items-center w-full hidden xs:flex">
        <img 
          src={Logo} 
          alt="Логотип" 
          className="w-5.5 h-5.5 text-secondary-light"
        />
        <div className="flex gap-4">
          <img 
            src={bell_1} 
            alt="Уведомления" 
            className="w-5.5 h-5.5 text-secondary-light"
          />
          <img 
            src={First_Icon} 
            alt="Профиль" 
            className="w-5.5 h-5.5 text-secondary-light"
          />
        </div>
      </div>

      <div className="flex justify-center items-center w-full xs:hidden">
        <img 
          src={Logo} 
          alt="Логотип" 
          className="w-5.5 h-5.5 text-secondary-light"
        />
      </div>
    </header>
  );
}