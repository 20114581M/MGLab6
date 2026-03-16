import { useRef } from "react"
export default function UncontrolledForm(){
    const StudentNameRef = useRef<HTMLInputElement>(null)
    const StudentIDRef = useRef<HTMLInputElement>(null)
    const BookTitleRef = useRef<HTMLInputElement>(null)
    const AuthorRef = useRef<HTMLInputElement>(null)
    const Reasonref = useRef<HTMLInputElement>(null)
    const HandleSubmit = (e: React.ChangeEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if (StudentNameRef.current) {
            console.log(`Student Name ${StudentNameRef.current.value}`)
            StudentNameRef.current.value=""
        }
        if (StudentIDRef.current) {
            console.log(`Student ID ${StudentIDRef.current.value}`)
            StudentIDRef.current.value=""
        }
        if (BookTitleRef.current) {
            console.log(`Book Title ${BookTitleRef.current.value}`)
            BookTitleRef.current.value=""
        }
        if (AuthorRef.current) {
            console.log(`Book Author ${AuthorRef.current.value}`)
            AuthorRef.current.value=""
        }
        if (Reasonref.current) {
            console.log(`Borrowing Reason ${Reasonref.current.value}`)
            Reasonref.current.value=""
        }
        

    }
    return(
        <>
            <form onSubmit={HandleSubmit} className="FormField">
                <h1 className="FormTitle">Uncontrolled Form</h1>
                <input
                    type="text"
                    className="TextInput"
                    placeholder="Type your Student Name here"
                    ref={StudentNameRef}
                />
                <input
                    type="Number"
                    className="TextInput"
                    placeholder="Type Student ID Here"
                    ref={StudentIDRef}
                />
                <input
                    type="Text"
                    className="TextInput"
                    placeholder="Type Book Title Here"
                    ref={BookTitleRef}
                />
                <input
                    type="Text"
                    className="TextInput"
                    placeholder="Type Author Here"
                    ref={AuthorRef}
                />
                <input
                    type="TextArea"
                    className="TextInput"
                    placeholder="Type Reason Here"
                    ref={Reasonref}
                />
                <button className="SubmitButton" type="submit">Submit Borower</button>
            </form>
        </>
    )
}