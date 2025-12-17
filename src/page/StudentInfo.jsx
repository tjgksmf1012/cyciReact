import React from "react"
import stu from "../data/student.json"

export default function StudentInfo(){

    const studentList = stu.student;

    return(
        <>
            <div>
                <h1>학생 정보 리스트</h1>
                
                <table>
                    <thead>
                        <tr >
                            <th>이름</th>
                            <th>나이</th>
                            <th>이메일</th>
                            <th>지역</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentList.map((student) => (
                            <tr>
                                <td>{student.name}</td>
                                <td>{student.age}</td>
                                <td>{student.email}</td>
                                <td>{student.region}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}