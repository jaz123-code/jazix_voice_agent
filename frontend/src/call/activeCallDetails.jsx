import AssistantSpeechIndicator from "./AssitantSpeechIndicator";
import VolumeLevel from "./volumeLevel";


const ActiveCallDetails=({assistantIsSpeaking, volumeLevel, endCallCallback})=>{
    return <div className="active-call-detail">
        <div className="call-info">
            <AssistantSpeechIndicator isSpeaking={assistantIsSpeaking}/>
            <VolumeLevel volume={volumeLevel}/>

        </div>
        <div className="end-call-button">
            <button onClick={endCallCallback}>End Call</button>
        
        </div>
    </div>
}
export default ActiveCallDetails;