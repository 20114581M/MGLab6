import { useState } from "react"

export default function ControlledForm(){
    const [StudentDetails, SetStudentDetauls] = useState({
        studentName:"",
        StudentID:"",
        BookTitle:"",
        Author:"",
        Reason:""
    })
    const [StudentBorrowerList, SetStudentBorrowerList] = useState<any[]>([])
    const HandleInput = (e: React.SyntheticEvent<HTMLInputElement>)=> {
        const AcquiredInformation = e.currentTarget
        const {name,value} = AcquiredInformation
        SetStudentDetauls((PreviouSEmptyValues) =>({
            ...PreviouSEmptyValues,
            [name]:value
        }))
    
    }
    const HandleSubmitBorrower = (e: React.SyntheticEvent<HTMLFormElement>)=>{
        e.preventDefault()
        SetStudentBorrowerList((prev)=>[...prev,StudentDetails])
        SetStudentDetauls({
            studentName:"",
            StudentID:"",
            BookTitle:"",
            Author:"",
            Reason:"" 
        })
        alert(`successfully Recorded ${StudentDetails.studentName} as Borrower of ${StudentDetails.BookTitle}`)
    }
   
    return(
        <>
            <form onSubmit={HandleSubmitBorrower} className="FormField">
                <h1 className="FormTitle">Controlled Form</h1>
                <input
                    type="text"
                    required
                    className="TextInput"
                    placeholder="Type your Student Name here"
                    name="studentName"
                    value={StudentDetails.studentName}
                    onChange={HandleInput}
                />
                <input
                    type="Number"
                    required
                    className="TextInput"
                    name="StudentID"
                    value={StudentDetails.StudentID}
                    placeholder="Type Student ID Here"
                    onChange={HandleInput}
                />
                <input
                    type="Text"
                    required
                    className="TextInput"
                    name="BookTitle"
                    value={StudentDetails.BookTitle}
                    placeholder="Type Book Title Here"
                    onChange={HandleInput}
                />
                <input
                    type="Text"
                    required
                    className="TextInput"
                    name="Author"
                    value={StudentDetails.Author}
                    placeholder="Type Author Here"
                    onChange={HandleInput}
                />
                <input
                    type="TextArea"
                    required
                    className="TextInput"
                    name="Reason"
                    value={StudentDetails.Reason}
                    placeholder="Type Reason Here"
                    onChange={HandleInput}
                />
                <button className="SubmitButton" type="submit">Submit Borrower</button>
            </form>
            <h1 className="TableFormTitle">Controlled Form Burrowers</h1>
            <table>
                <tr>
                    <td>Student Name</td>
                    <td>Student ID</td>
                    <td>Book Title</td>
                    <td>Author</td>
                    <td>Reason For Borrowing</td>
                </tr>
                {
                StudentBorrowerList.map((eachBorrower)=>{
                    return(
                           <tr>
                            <td>{eachBorrower.studentName}</td>
                            <td>{eachBorrower.StudentID}</td>
                            <td>{eachBorrower.BookTitle}</td>
                            <td>{eachBorrower.Author}</td>
                            <td>{eachBorrower.Reason}</td>
                           </tr> 
                        )
                    })
                }
            </table>
            
        </>
    )
}