import { useState, useCallback, useRef } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';

export const useCanvasManager = () => {
    const [layout, setLayout] = useState({
        room: {
            id: 'room_1',
            name: 'Main Dining Hall',
            width: 1200,
            height: 800,
            backgroundImage: ''
        },
        colorSettings: {
            available: '#3B82F6',
            booked: '#FF6644',
            reserved: '#AEAB00',
            outOfService: '#9E9E9E',
            selected: '#18CA75'
        },
        tables: []
    });

    const [tables, setTables] = useState([]);
    const [colorSettings, setColorSettings] = useState(layout.colorSettings);
    const historyRef = useRef([]);
    const historyIndexRef = useRef(-1);

    const saveToHistory = useCallback((newState) => {
        const newHistory = historyRef.current.slice(0, historyIndexRef.current + 1);
        newHistory.push(newState);
        historyRef.current = newHistory;
        historyIndexRef.current = newHistory.length - 1;
    }, []);

    const addTable = useCallback((tableData) => {
        const newTable = {
            id: `T${Date.now()}`,
            name: tableData.name || `Table ${tables.length + 1}`,
            layout: tableData.layout || 'round',
            capacity: tableData.capacity || 4,
            position: tableData.position || { x: 200, y: 150 },
            rotation: 0,
            status: 'available',
            seats: generateSeats(tableData.layout || 'round', tableData.capacity || 4, tableData.position || { x: 200, y: 150 })
        };

        const newTables = [...tables, newTable];
        setTables(newTables);
        saveToHistory({ tables: newTables, colorSettings });
    }, [tables, colorSettings, saveToHistory]);

    const updateTable = useCallback((updatedTable) => {
        const newTables = tables.map(table => 
            table.id === updatedTable.id ? updatedTable : table
        );
        setTables(newTables);
        saveToHistory({ tables: newTables, colorSettings });
    }, [tables, colorSettings, saveToHistory]);

    const deleteTable = useCallback((tableId) => {
        const newTables = tables.filter(table => table.id !== tableId);
        setTables(newTables);
        saveToHistory({ tables: newTables, colorSettings });
    }, [tables, colorSettings, saveToHistory]);

    const updateColorSettings = useCallback((newColorSettings) => {
        setColorSettings(newColorSettings);
        saveToHistory({ tables, colorSettings: newColorSettings });
    }, [tables, saveToHistory]);

    const saveLayout = useCallback(async (layoutData) => {
        try {
            const response = await apiFetch({
                path: '/seatmap/v1/layout',
                method: 'POST',
                data: {
                    room_id: 'default',
                    ...layoutData
                }
            });

            if (response.success) {
                setLayout(layoutData);
                return response;
            } else {
                throw new Error(response.message || 'Failed to save layout');
            }
        } catch (error) {
            console.error('Error saving layout:', error);
            throw error;
        }
    }, []);

    const loadLayout = useCallback(async () => {
        try {
            const response = await apiFetch({
                path: '/seatmap/v1/layout?room_id=default'
            });

            if (response && !response.error) {
                setLayout(response);
                setTables(response.tables || []);
                setColorSettings(response.colorSettings || layout.colorSettings);
                saveToHistory({ tables: response.tables || [], colorSettings: response.colorSettings || layout.colorSettings });
            } else {
                setTables([]);
                setColorSettings(layout.colorSettings);
                saveToHistory({ tables: [], colorSettings: layout.colorSettings });
            }
        } catch (error) {
            console.error('Error loading layout:', error);
            setTables([]);
            setColorSettings(layout.colorSettings);
            saveToHistory({ tables: [], colorSettings: layout.colorSettings });
        }
    }, [layout.colorSettings, saveToHistory]);

    const undo = useCallback(() => {
        if (historyIndexRef.current > 0) {
            historyIndexRef.current--;
            const previousState = historyRef.current[historyIndexRef.current];
            setTables(previousState.tables);
            setColorSettings(previousState.colorSettings);
        }
    }, []);

    const redo = useCallback(() => {
        if (historyIndexRef.current < historyRef.current.length - 1) {
            historyIndexRef.current++;
            const nextState = historyRef.current[historyIndexRef.current];
            setTables(nextState.tables);
            setColorSettings(nextState.colorSettings);
        }
    }, []);

    const canUndo = historyIndexRef.current > 0;
    const canRedo = historyIndexRef.current < historyRef.current.length - 1;

    return {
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
    };
};

// Helper function to generate seats around a table
const generateSeats = (layout, capacity, tablePosition) => {
    const seats = [];
    const seatRadius = 8;
    const tableRadius = 40;
    
    for (let i = 0; i < capacity; i++) {
        const angle = (i * 2 * Math.PI) / capacity;
        const seatX = tablePosition.x + Math.cos(angle) * (tableRadius + 20);
        const seatY = tablePosition.y + Math.sin(angle) * (tableRadius + 20);
        
        seats.push({
            id: `seat_${i + 1}`,
            position: { x: seatX, y: seatY },
            status: 'available'
        });
    }
    
    return seats;
};

