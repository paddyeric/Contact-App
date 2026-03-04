import { CONTACTS_MOCK } from "../../../../mock/contacts";
import Menu from "../components/menu";
import MenuLink from "../components/menu-link";
import style from "../contact/layout.module.css";

export default function ContactLayout({ children }) {

  
  return (
    <div className={style.Layout}>
      <aside className={style.Sidebar}>
        <h4 className={style.Subtitle}>Links</h4>
        <Menu className={style.Menu}>
              <MenuLink href="/contact/birthdays"> 🎂 Birthdays</MenuLink>
        </Menu>

        <h4 className={style.Subtitle}>Links</h4>
        <Menu className={style.Menu}>
            {CONTACTS_MOCK.map((contact) => (
                <MenuLink key={contact.id} href={`/contact/${contact.id}`}>
                  <div className={style.Card}>
                    <img src={contact.avatarUrl}/>
                  {contact.firstName} {contact.lastName}
                  </div>
                </MenuLink>
            ))}
        </Menu>
      </aside>

      {children}
    </div>
  );
}
