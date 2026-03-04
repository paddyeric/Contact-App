import Menu from '@/app/components/menu';
import { CONTACTS_MOCK } from './../../../../../mock/contacts';
import style from './page.module.css'
import Link  from 'next/link';
import MenuLink from '@/app/components/menu-link';


export default async function Birthdays({searchParams}){
    const favorite = (await searchParams).favorite === 'true';

    return(
        <main className={style.Main}>
            <h2>Birthdays</h2>

            <Menu>
                <MenuLink href='/contact/birthdays' hasSearchParams>All</MenuLink>
                <MenuLink href='/contact/birthdays?favorite=true' hasSearchParams>Favorite</MenuLink>
            </Menu>

            <ul>
                {CONTACTS_MOCK.filter((contacts) => favorite ? contacts.favorite === favorite : true).map((contacts)=>(
                    <li key={contacts.id} >
                        <Link className={style.Card} href={`/contact/${contacts.id}`}>
                        <img src={contacts.avatarUrl}/>

                        <h3>{contacts.firstName} {contacts.lastName}</h3>
                        <p>{contacts.dateOfBirth}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    )
}