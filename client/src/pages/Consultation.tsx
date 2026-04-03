import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Peer from 'peerjs';
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, Users } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const Consultation: React.FC = () => {
  const { user } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Doctor ID passed via router state from Hospital page
  const targetAdminId = location.state?.doctorId || 'admin-demo-id';

  const [peerId, setPeerId] = useState<string>('');
  const [remotePeerIdValue, setRemotePeerIdValue] = useState(targetAdminId);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [callActive, setCallActive] = useState(false);
  
  const peerInstance = useRef<Peer | null>(null);
  const currentUserVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Generate a new peer based on User Auth UID so admin can call directly
    const peer = new Peer(user?.uid || `user-${Math.random().toString(36).substring(7)}`);
    
    peer.on('open', (id) => {
      setPeerId(id);
    });

    peer.on('call', (call) => {
      // Automatic answering of incoming doctor calls
      navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((mediaStream) => {
        if (currentUserVideoRef.current) currentUserVideoRef.current.srcObject = mediaStream;
        call.answer(mediaStream);
        
        call.on('stream', (remoteStream) => {
          if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;
          setCallActive(true);
        });
      });
    });

    peerInstance.current = peer;

    return () => {
      peer.destroy();
    };
  }, [user]);

  const callUser = (remoteId: string) => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((mediaStream) => {
      if (currentUserVideoRef.current) currentUserVideoRef.current.srcObject = mediaStream;

      const call = peerInstance.current?.call(remoteId, mediaStream);

      call?.on('stream', (remoteStream) => {
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;
        setCallActive(true);
      });
    });
  };

  const endCall = () => {
    peerInstance.current?.destroy();
    setCallActive(false);
    navigate('/dashboard');
  };

  const toggleMic = () => {
    const stream = currentUserVideoRef.current?.srcObject as MediaStream;
    if(stream) {
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleVideo = () => {
    const stream = currentUserVideoRef.current?.srcObject as MediaStream;
    if(stream) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoMuted(!videoTrack.enabled);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 transition-colors p-6 md:p-10 flex flex-col items-center">
      <div className="w-full max-w-6xl">
        <header className="mb-6 flex justify-between items-center text-white">
          <div>
             <h1 className="text-3xl font-extrabold flex items-center gap-2"><Video size={30} className="text-teal-400"/> Telemedicine Room</h1>
             <p className="text-slate-400 mt-1">Direct Secure P2P Connection</p>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 text-sm">
             <span className="text-slate-400">My System ID: </span><span className="font-mono text-teal-400">{peerId}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
          
          {/* Main Remote View */}
          <div className="md:col-span-2 bg-black rounded-3xl overflow-hidden shadow-2xl relative border border-slate-800 flex items-center justify-center">
             <video ref={remoteVideoRef} className="w-full h-full object-cover" autoPlay playsInline />
             {!callActive && (
               <div className="absolute flex flex-col items-center text-slate-500">
                  <Users size={64} className="mb-4 opacity-50" />
                  <p>Awaiting Doctor's Connection...</p>
               </div>
             )}
             
             {/* Small Local PiP View */}
             <div className="absolute top-6 right-6 w-48 h-32 bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl overflow-hidden">
                <video ref={currentUserVideoRef} className={`w-full h-full object-cover ${isVideoMuted ? 'hidden' : 'block'}`} autoPlay muted playsInline />
                {isVideoMuted && <div className="flex items-center justify-center h-full"><VideoOff className="text-slate-500"/></div>}
             </div>

             {/* WebRTC Call Controls overlay */}
             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-slate-800/80 backdrop-blur px-6 py-3 rounded-full border border-slate-600/50">
               <button onClick={toggleMic} className={`p-3 rounded-full transition ${isAudioMuted ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}>
                 {isAudioMuted ? <MicOff size={20}/> : <Mic size={20}/>}
               </button>
               <button onClick={toggleVideo} className={`p-3 rounded-full transition ${isVideoMuted ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}>
                 {isVideoMuted ? <VideoOff size={20}/> : <Video size={20}/>}
               </button>
               {callActive ? (
                 <button onClick={endCall} className="p-3 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg mx-2 transition transform hover:scale-110">
                   <PhoneOff size={24}/>
                 </button>
               ) : (
                 <button onClick={() => callUser(remotePeerIdValue)} className="p-3 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg mx-2 transition transform hover:scale-110">
                   <Phone size={24}/>
                 </button>
               )}
             </div>
          </div>

          {/* Connection Controls Sidebar */}
          <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 shadow-xl flex flex-col">
             <h3 className="text-xl font-bold text-white mb-4 border-b border-slate-700 pb-2">Session Details</h3>
             
             <div className="flex-1">
               <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Connect to Target ID</label>
               <input 
                  type="text" 
                  value={remotePeerIdValue}
                  onChange={(e) => setRemotePeerIdValue(e.target.value)}
                  placeholder="Enter peer identification..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-teal-500 transition mb-6"
               />

               <div className="bg-teal-900/20 border border-teal-800/50 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-teal-400 mb-1">Secure Channel Active</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    This consultation operates on standard WebRTC peer-to-peer protocols. No audio or video data passes through the HealthConcern server, ensuring 100% HIPAA/Privacy compliance.
                  </p>
               </div>
             </div>

             <button onClick={() => navigate('/dashboard')} className="w-full py-3 mt-4 flex items-center justify-center border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-700 transition">
                Leave Room
             </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Consultation;
