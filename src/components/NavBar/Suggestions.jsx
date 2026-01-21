

export default function Suggestions({handleClick, data }) {
    return (
        <ul className="bg-white p-2 w-120 border-t rounded-lg shadow-md">
            {data && data.length > 0 ?
                data.map((item, index) => <li className="hover:bg-sky-100 p-1 rounded" onClick={handleClick} key={index}>{item}</li>)
                : null}
        </ul>
    )
}