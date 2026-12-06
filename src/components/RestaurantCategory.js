const RestaurantCategory = ({ data, showItems, setShowIndex, hideItems }) => {
    const handleClick = () => {
       showItems === false ? setShowIndex() : hideItems(-1);
    }
    return (
        <div>
            <div className="w-6/12 mx-auto my-6 bg-gray-100 shadow-lg p-4">
                <div className="flex justify-between cursor-pointer" onClick={handleClick}>
                    <span className="font-bold text-lg">
                        {data.title} ({data.items.length})
                    </span>
                    <span>🔽</span>
                </div>

                {showItems && (
                    <ul className="py-2 text-left">
                        {data.items.map((item, index) => (
                            <li key={`${data.title}-${index}`} className="border-b border-gray-200 p-2">
                                {item.name}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default RestaurantCategory;