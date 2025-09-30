import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { 
    Panel, 
    PanelBody, 
    PanelRow, 
    TextControl, 
    SelectControl,
    Button,
    RangeControl
} from '@wordpress/components';

const TablePropertiesPanel = ({ selectedTable, onTableAdd, onTableUpdate }) => {
    const [tableForm, setTableForm] = useState({
        name: '',
        layout: 'round',
        capacity: 4,
        position: { x: 200, y: 150 }
    });

    const tableLayouts = [
        { label: __('Round', 'seat-mapping-plugin'), value: 'round' },
        { label: __('Square', 'seat-mapping-plugin'), value: 'square' },
        { label: __('Horizontal Long', 'seat-mapping-plugin'), value: 'horizontal' },
        { label: __('Vertical Long', 'seat-mapping-plugin'), value: 'vertical' }
    ];

    const handleAddTable = () => {
        if (tableForm.name.trim()) {
            onTableAdd(tableForm);
            setTableForm({
                name: '',
                layout: 'round',
                capacity: 4,
                position: { x: 200, y: 150 }
            });
        }
    };

    const handleUpdateTable = () => {
        if (selectedTable && tableForm.name.trim()) {
            onTableUpdate({
                ...selectedTable,
                name: tableForm.name,
                layout: tableForm.layout,
                capacity: tableForm.capacity
            });
        }
    };

    const handleResetForm = () => {
        setTableForm({
            name: '',
            layout: 'round',
            capacity: 4,
            position: { x: 200, y: 150 }
        });
    };

    // Update form when selected table changes
    useState(() => {
        if (selectedTable) {
            setTableForm({
                name: selectedTable.name,
                layout: selectedTable.layout,
                capacity: selectedTable.capacity,
                position: selectedTable.position
            });
        }
    }, [selectedTable]);

    return (
        <Panel>
            <PanelBody title={__('Table Properties', 'seat-mapping-plugin')} initialOpen={true}>
                <PanelRow>
                    <TextControl
                        label={__('Table Name', 'seat-mapping-plugin')}
                        value={tableForm.name}
                        onChange={(value) => setTableForm({...tableForm, name: value})}
                        placeholder={__('e.g., T1, Table 1', 'seat-mapping-plugin')}
                    />
                </PanelRow>
                
                <PanelRow>
                    <SelectControl
                        label={__('Table Layout', 'seat-mapping-plugin')}
                        value={tableForm.layout}
                        options={tableLayouts}
                        onChange={(value) => setTableForm({...tableForm, layout: value})}
                    />
                </PanelRow>
                
                <PanelRow>
                    <RangeControl
                        label={__('Seat Capacity', 'seat-mapping-plugin')}
                        value={tableForm.capacity}
                        onChange={(value) => setTableForm({...tableForm, capacity: value})}
                        min={1}
                        max={12}
                    />
                </PanelRow>

                <PanelRow>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {selectedTable ? (
                            <Button
                                variant="primary"
                                onClick={handleUpdateTable}
                                disabled={!tableForm.name.trim()}
                            >
                                {__('Update Table', 'seat-mapping-plugin')}
                            </Button>
                        ) : (
                            <Button
                                variant="primary"
                                onClick={handleAddTable}
                                disabled={!tableForm.name.trim()}
                            >
                                {__('Add Table', 'seat-mapping-plugin')}
                            </Button>
                        )}
                        
                        <Button
                            variant="secondary"
                            onClick={handleResetForm}
                        >
                            {__('Reset', 'seat-mapping-plugin')}
                        </Button>
                    </div>
                </PanelRow>

                {selectedTable && (
                    <PanelRow>
                        <div style={{ 
                            padding: '12px', 
                            backgroundColor: '#f0f0f1', 
                            borderRadius: '4px',
                            fontSize: '12px'
                        }}>
                            <strong>{__('Selected Table:', 'seat-mapping-plugin')}</strong><br/>
                            {selectedTable.name} ({selectedTable.layout})<br/>
                            {__('Capacity:', 'seat-mapping-plugin')} {selectedTable.capacity}<br/>
                            {__('Position:', 'seat-mapping-plugin')} ({selectedTable.position.x}, {selectedTable.position.y})
                        </div>
                    </PanelRow>
                )}
            </PanelBody>
        </Panel>
    );
};

export default TablePropertiesPanel;

