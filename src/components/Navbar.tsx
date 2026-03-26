import dayjs from "dayjs"

import { navIcons, navLinks } from "../constants"

const Navbar = () => {
  return (
    <nav>
        <div className="">
            <img src="/images/logo.svg" alt="logo" />
            <p className="font-bold">Parv's Portfolio</p>
            <ul>
                {navLinks.map(({ id, name }) => (
                    <li key={id}>
                        <p>{name}</p>
                    </li>
                ))}
            </ul>
        </div>
        <div className="">
            <ul>
                {navIcons.map(({ id, img }) => (
                    <li key = { id }>
                        <img src={img} className="icon-hover" alt={`icon-${id}`} />
                    </li>
                ))}
            </ul>
            <time>
                {dayjs().format("ddd MMM D hh:mm A")}
            </time>
        </div>
    </nav>
  )
}

export default Navbar