import { CONTACTS_MOCK } from "../../../../../mock/contacts";
import style from './page.module.css'


const INFO_ITEMS = [
    {key: 'phone', label:'Phone'},
    {key: 'email', label:'Email'},
    {key: 'address', label:'Address'},
    {key: 'dateOfBirth', label:'Date Of Birth'},
    {key: 'notes', label:'Notes'},
];

export default async function ContactView({params}){

    const {id} = await params;
    const contact = CONTACTS_MOCK.find((contact)=> contact.id === id);

    return(
        <main className={style.Main}>
            <div className={style.Content}>
                <header className={style.Header}>
                    <img src={contact.avatarUrl} />
                    <h1>
                        {contact.firstName} {contact.lastName}
                    </h1>
                </header>

                <div className={style.Info}>
                    <ul>
                        {INFO_ITEMS.map((item)=>(
                            <li key={item.key}>
                                <p className={style.label}>{item.label}</p>
                                {contact[item.key]}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </main>
    )
}