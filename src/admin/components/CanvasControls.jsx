import { __ } from '@wordpress/i18n';
import { 
    Panel, 
    PanelBody, 
    PanelRow, 
    Button,
    ButtonGroup
} from '@wordpress/components';

const CanvasControls = ({ onUndo, onRedo, canUndo, canRedo, onSave, isLoading }) => {
    return (
        <Panel>
            <PanelBody title={__('Canvas Controls', 'seat-mapping-plugin')} initialOpen={true}>
                <PanelRow>
                    <ButtonGroup style={{ width: '100%' }}>
                        <Button
                            variant="secondary"
                            onClick={onUndo}
                            disabled={!canUndo}
                            title={__('Undo last action', 'seat-mapping-plugin')}
                        >
                            ↶ {__('Undo', 'seat-mapping-plugin')}
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={onRedo}
                            disabled={!canRedo}
                            title={__('Redo last action', 'seat-mapping-plugin')}
                        >
                            ↷ {__('Redo', 'seat-mapping-plugin')}
                        </Button>
                    </ButtonGroup>
                </PanelRow>

                <PanelRow>
                    <Button
                        variant="primary"
                        onClick={onSave}
                        disabled={isLoading}
                        style={{ width: '100%' }}
                    >
                        {isLoading ? __('Saving...', 'seat-mapping-plugin') : __('Save Layout', 'seat-mapping-plugin')}
                    </Button>
                </PanelRow>

                <PanelRow>
                    <div style={{ 
                        padding: '12px', 
                        backgroundColor: '#f0f0f1', 
                        borderRadius: '4px',
                        fontSize: '12px'
                    }}>
                        <strong>{__('Canvas Tips:', 'seat-mapping-plugin')}</strong><br/>
                        • {__('Click and drag tables to move them', 'seat-mapping-plugin')}<br/>
                        • {__('Click on tables to select and edit them', 'seat-mapping-plugin')}<br/>
                        • {__('Use Undo/Redo to manage changes', 'seat-mapping-plugin')}<br/>
                        • {__('Save your layout regularly', 'seat-mapping-plugin')}
                    </div>
                </PanelRow>
            </PanelBody>
        </Panel>
    );
};

export default CanvasControls;

