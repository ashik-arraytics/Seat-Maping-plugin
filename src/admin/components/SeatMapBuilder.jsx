import { useState, useEffect, useRef } from 'react';
import { Stage, Layer, Rect, Circle, Text, Image } from 'react-konva';
import { __ } from '@wordpress/i18n';
import { 
    Button, 
    Panel, 
    PanelBody, 
    PanelRow, 
    TextControl, 
    SelectControl,
    ColorPicker,
    Spinner,
    Notice
} from '@wordpress/components';
import { useCanvasManager } from '../hooks/useCanvasManager';
import TablePropertiesPanel from './TablePropertiesPanel';
import ColorSettingsPanel from './ColorSettingsPanel';
import CanvasControls from './CanvasControls';

const SeatMapBuilder = () => {
    const [roomSettings, setRoomSettings] = useState({
        name: 'Main Dining Hall',
        width: 1200,
        height: 800,
        backgroundImage: ''
    });
    
    const [selectedTable, setSelectedTable] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [notice, setNotice] = useState(null);
    
    const {
        layout,
        colorSettings,
        tables,
        addTable,
        updateTable,
        deleteTable,
        updateColorSettings,
        saveLayout,
        loadLayout,
        undo,
        redo,
        canUndo,
        canRedo
    } = useCanvasManager();

    useEffect(() => {
        loadLayout();
    }, []);

    const handleSaveLayout = async () => {
        setIsLoading(true);
        try {
            await saveLayout({
                room: roomSettings,
                colorSettings,
                tables
            });
            setNotice({
                type: 'success',
                message: __('Layout saved successfully!', 'seat-mapping-plugin')
            });
        } catch (error) {
            setNotice({
                type: 'error',
                message: __('Failed to save layout. Please try again.', 'seat-mapping-plugin')
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleTableSelect = (tableId) => {
        const table = tables.find(t => t.id === tableId);
        setSelectedTable(table);
    };

    const handleTableUpdate = (updatedTable) => {
        updateTable(updatedTable);
        setSelectedTable(updatedTable);
    };

    const renderTable = (table) => {
        const { id, name, layout, capacity, position, rotation, status, seats } = table;
        const color = colorSettings[status] || colorSettings.available;

        // Render table shape based on layout
        let tableShape;
        switch (layout) {
            case 'round':
                tableShape = (
                    <Circle
                        key={`table-${id}`}
                        x={position.x}
                        y={position.y}
                        radius={40}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                        draggable
                        onDragEnd={(e) => {
                            updateTable({
                                ...table,
                                position: { x: e.target.x(), y: e.target.y() }
                            });
                        }}
                        onClick={() => handleTableSelect(id)}
                    />
                );
                break;
            case 'square':
                tableShape = (
                    <Rect
                        key={`table-${id}`}
                        x={position.x - 30}
                        y={position.y - 30}
                        width={60}
                        height={60}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                        draggable
                        onDragEnd={(e) => {
                            updateTable({
                                ...table,
                                position: { x: e.target.x() + 30, y: e.target.y() + 30 }
                            });
                        }}
                        onClick={() => handleTableSelect(id)}
                    />
                );
                break;
            case 'horizontal':
                tableShape = (
                    <Rect
                        key={`table-${id}`}
                        x={position.x - 50}
                        y={position.y - 20}
                        width={100}
                        height={40}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                        draggable
                        onDragEnd={(e) => {
                            updateTable({
                                ...table,
                                position: { x: e.target.x() + 50, y: e.target.y() + 20 }
                            });
                        }}
                        onClick={() => handleTableSelect(id)}
                    />
                );
                break;
            case 'vertical':
                tableShape = (
                    <Rect
                        key={`table-${id}`}
                        x={position.x - 20}
                        y={position.y - 50}
                        width={40}
                        height={100}
                        fill={color}
                        stroke="#333"
                        strokeWidth={2}
                        draggable
                        onDragEnd={(e) => {
                            updateTable({
                                ...table,
                                position: { x: e.target.x() + 20, y: e.target.y() + 50 }
                            });
                        }}
                        onClick={() => handleTableSelect(id)}
                    />
                );
                break;
            default:
                tableShape = null;
        }

        return (
            <g key={id}>
                {tableShape}
                <Text
                    x={position.x - 20}
                    y={position.y + 60}
                    text={name}
                    fontSize={12}
                    fill="#333"
                />
                {/* Render seats */}
                {seats.map((seat) => (
                    <Circle
                        key={seat.id}
                        x={seat.position.x}
                        y={seat.position.y}
                        radius={8}
                        fill={colorSettings[seat.status] || colorSettings.available}
                        stroke="#333"
                        strokeWidth={1}
                    />
                ))}
            </g>
        );
    };

    return (
        <div className="seat-mapping-builder">
            <div className="seat-mapping-header">
                <h1>{__('Seat Map Builder', 'seat-mapping-plugin')}</h1>
                {notice && (
                    <Notice
                        status={notice.type}
                        onRemove={() => setNotice(null)}
                    >
                        {notice.message}
                    </Notice>
                )}
            </div>

            <div className="seat-mapping-content">
                <div className="seat-mapping-sidebar">
                    <Panel>
                        <PanelBody title={__('Room Settings', 'seat-mapping-plugin')} initialOpen={true}>
                            <PanelRow>
                                <TextControl
                                    label={__('Room Name', 'seat-mapping-plugin')}
                                    value={roomSettings.name}
                                    onChange={(value) => setRoomSettings({...roomSettings, name: value})}
                                />
                            </PanelRow>
                            <PanelRow>
                                <TextControl
                                    label={__('Width', 'seat-mapping-plugin')}
                                    type="number"
                                    value={roomSettings.width}
                                    onChange={(value) => setRoomSettings({...roomSettings, width: parseInt(value)})}
                                />
                            </PanelRow>
                            <PanelRow>
                                <TextControl
                                    label={__('Height', 'seat-mapping-plugin')}
                                    type="number"
                                    value={roomSettings.height}
                                    onChange={(value) => setRoomSettings({...roomSettings, height: parseInt(value)})}
                                />
                            </PanelRow>
                        </PanelBody>
                    </Panel>

                    <TablePropertiesPanel
                        selectedTable={selectedTable}
                        onTableAdd={addTable}
                        onTableUpdate={handleTableUpdate}
                    />

                    <ColorSettingsPanel
                        colorSettings={colorSettings}
                        onColorChange={updateColorSettings}
                    />

                    <CanvasControls
                        onUndo={undo}
                        onRedo={redo}
                        canUndo={canUndo}
                        canRedo={canRedo}
                        onSave={handleSaveLayout}
                        isLoading={isLoading}
                    />
                </div>

                <div className="seat-mapping-canvas">
                    <Stage
                        width={roomSettings.width}
                        height={roomSettings.height}
                        style={{ border: '1px solid #ccc' }}
                    >
                        <Layer>
                            {/* Background */}
                            <Rect
                                x={0}
                                y={0}
                                width={roomSettings.width}
                                height={roomSettings.height}
                                fill="#f8f9fa"
                                stroke="#dee2e6"
                                strokeWidth={1}
                            />
                            
                            {/* Render tables */}
                            {tables.map(renderTable)}
                        </Layer>
                    </Stage>
                </div>
            </div>
        </div>
    );
};

export default SeatMapBuilder;

