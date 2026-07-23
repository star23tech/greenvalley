import { Link } from 'react-router-dom';
export default function ButtonLink({to,href,children,variant='primary',className=''}){const cls=`button button--${variant} ${className}`;return href?<a className={cls} href={href}>{children}</a>:<Link className={cls} to={to}>{children}</Link>}
