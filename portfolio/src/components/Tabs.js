import React, { useState } from 'react';

import './Tabs.css';

function Tabs(props) {
    const [currentTab, setCurrentTab] = useState('1');

    const handleTabClick = (e) => {
        setCurrentTab(e.target.id);
    }

    return (
        <div className='container'>
            <div className='tabs'>
                {props.tabs.map((tab, i) =>
                    <button key={i} id={tab.id} disabled={currentTab === `${tab.id}`} onClick={(handleTabClick)}>{tab.tabTitle}</button>
                )}
            </div>
            <div className='content'>
                {props.tabs.map((tab, i) =>
                    <div key={i}>
                        {currentTab === `${tab.id}` && tab.content}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Tabs;