import style from '../contact/page.module.css'

export default function Contact(){
    return(
        <main className={style.Main}>
            <h2>Welcome to your Contacts</h2>
            <div className={style.Card}>
                <p>This area shows details of the person selected</p>
                <p>
                    use the sidebar on the left to {""}
                    <strong>browse your list and click any name</strong>
                    to open their profile
                </p>

                <p>
                    use the sidebar on the left to {""}
                    <strong>browse your list and click any name</strong>
                    to open their profile
                </p>
            </div>
        </main>
    )
}