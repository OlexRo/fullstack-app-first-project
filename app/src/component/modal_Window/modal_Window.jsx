import "./modal_Window.css";

// eslint-disable-next-line react/prop-types
export default function ModalWindow ({children, active, setActive}){
    return (
        <div
            className={active
                ? 'Modal_Wrapper active'
                : 'Modal_Wrapper'}
                onClick={() => setActive(false)}>
            <div className={active
                ? 'Modal_Content active'
                : 'Modal_Content'}
                onClick={e => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}