import React from "react";

function UserInfo({ name, age }) {
    return (
        <div>
            <p> Họ tên: {name}</p>
            <p>Tuổi: {age}</p>
        </div>
    );
}

export default UserInfo;
