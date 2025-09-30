import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { 
    Panel, 
    PanelBody, 
    PanelRow, 
    Button,
    ColorIndicator
} from '@wordpress/components';

const ColorSettingsPanel = ({ colorSettings, onColorChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [editingColor, setEditingColor] = useState(null);

    const colorOptions = [
        { key: 'available', label: __('Available', 'seat-mapping-plugin'), default: '#3B82F6' },
        { key: 'booked', label: __('Booked', 'seat-mapping-plugin'), default: '#FF6644' },
        { key: 'reserved', label: __('Reserved', 'seat-mapping-plugin'), default: '#AEAB00' },
        { key: 'outOfService', label: __('Out of Service', 'seat-mapping-plugin'), default: '#9E9E9E' },
        { key: 'selected', label: __('Selected', 'seat-mapping-plugin'), default: '#18CA75' }
    ];

    const handleColorChange = (colorKey, newColor) => {
        const updatedColors = {
            ...colorSettings,
            [colorKey]: newColor
        };
        onColorChange(updatedColors);
    };

    const resetColors = () => {
        const defaultColors = {};
        colorOptions.forEach(option => {
            defaultColors[option.key] = option.default;
        });
        onColorChange(defaultColors);
    };

    return (
        <Panel>
            <PanelBody 
                title={__('Color Settings', 'seat-mapping-plugin')} 
                initialOpen={false}
            >
                {colorOptions.map((option) => (
                    <PanelRow key={option.key}>
                        <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            width: '100%'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <ColorIndicator colorValue={colorSettings[option.key]} />
                                <span>{option.label}</span>
                            </div>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <input
                                    type="color"
                                    value={colorSettings[option.key]}
                                    onChange={(e) => handleColorChange(option.key, e.target.value)}
                                    style={{
                                        width: '30px',
                                        height: '30px',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer'
                                    }}
                                />
                                <Button
                                    variant="tertiary"
                                    size="small"
                                    onClick={() => handleColorChange(option.key, option.default)}
                                    title={__('Reset to default', 'seat-mapping-plugin')}
                                >
                                    ↺
                                </Button>
                            </div>
                        </div>
                    </PanelRow>
                ))}

                <PanelRow>
                    <Button
                        variant="secondary"
                        onClick={resetColors}
                        style={{ width: '100%' }}
                    >
                        {__('Reset All Colors', 'seat-mapping-plugin')}
                    </Button>
                </PanelRow>

                <PanelRow>
                    <div style={{ 
                        padding: '12px', 
                        backgroundColor: '#f0f0f1', 
                        borderRadius: '4px',
                        fontSize: '12px'
                    }}>
                        <strong>{__('Color Legend:', 'seat-mapping-plugin')}</strong><br/>
                        {colorOptions.map(option => (
                            <div key={option.key} style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: '2px 0' }}>
                                <div style={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: colorSettings[option.key],
                                    borderRadius: '2px',
                                    border: '1px solid #333'
                                }}></div>
                                <span>{option.label}</span>
                            </div>
                        ))}
                    </div>
                </PanelRow>
            </PanelBody>
        </Panel>
    );
};

export default ColorSettingsPanel;

