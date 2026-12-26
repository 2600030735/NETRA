function StudentCard(props) {
return (
<div>
    <h2>{props.name}</h2>
    <p>Roll Number: {props.rollno}</p>
     <p>Branch: {props.branch}</p>
</div>
);
}
export default StudentCard;