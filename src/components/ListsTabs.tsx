import '../styles/ListsTabs.css'

interface ListsTabsProps {
    tabs: Record<string, string>;
    selectedList: string;
    setSelectedList: (list: string) => void;
}

function ListsTabs({tabs, selectedList, setSelectedList}: ListsTabsProps) {

    return (
        <div className="lists-tabs">
            {Object.entries(tabs).map(([key, label]) => (
                <button
                    key={key}
                    type="button"
                    className={`tab ${selectedList === key ? 'active' : ''}`}
                    onClick={() => setSelectedList(key)}
                >
                    {label}
                </button>
            ))}
        </div>
    )
}

export default ListsTabs