import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, storage } from '../lib/firebase';
import { signOut, sendPasswordResetEmail, updateProfile, sendEmailVerification } from 'firebase/auth';
import { doc, getDoc, updateDoc, setDoc, onSnapshot, collection } from 'firebase/firestore';
import { ref, uploadString, getDownloadURL } from 'firebase/storage';
import { User, LogOut, Settings, Camera, Check, Key, X, Home, CreditCard, LayoutDashboard } from 'lucide-react';
import { SaturnLogo } from '../components/SaturnLogo';
import { PricingSection } from '../components/PricingSection';

const resizeImage = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 256;
        const MAX_HEIGHT = 256;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const [editMode, setEditMode] = useState(false);
  const [editName, setEditName] = useState('');
  const [profilePicBase64, setProfilePicBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const [activeTab, setActiveTab] = useState<'home' | 'billing' | 'pricing'>('home');
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);

  
  useEffect(() => {
    if (user) {
      const isVerified = user.emailVerified || user.providerData.some((p: any) => p.providerId === 'google.com');
      const pendingCheckout = sessionStorage.getItem('pendingCheckout');
      
      if (pendingCheckout) {
        if (isVerified) {
          sessionStorage.removeItem('pendingCheckout');
          setActiveTab('pricing');
        }
      }
    }
  }, [user]);

  // Handle checkout selection from modal
  const handleSelectPlan = async (planName: string, price: string, optionType: string) => {
    alert("Dodo Payments checkout coming soon! This is a demo site.");
  };



  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setEditName(currentUser.displayName || '');
        setProfilePicBase64(currentUser.photoURL || null);
        
        // Fetch subscriptions and profile pic
        const userDocRef = doc(db, 'users', currentUser.uid);
        const subsUnsub = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.subscriptions && Array.isArray(data.subscriptions)) {
              setSubscriptions(data.subscriptions);
            }
            if (data.photoURL || data.photoBase64) {
              const photoData = data.photoURL || data.photoBase64;
              setProfilePicBase64(photoData);
              setUser((prev: any) => ({...prev, photoURL: photoData}));
            }
          }
        });
        
        return () => subsUnsub();
      } else {
        navigate('/');
      }
    });

    return unsubscribe;
  }, [navigate]);

  useEffect(() => {
    if (editMode) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [editMode]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handlePasswordReset = async () => {
    if (user?.email) {
      try {
        await sendPasswordResetEmail(auth, user.email);
        setMessage('Password reset email sent. Check your inbox.');
      } catch (error: any) {
        setMessage('Error sending reset email: ' + error.message);
      }
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const resizedBase64 = await resizeImage(file);
      setProfilePicBase64(resizedBase64);
    }
  };

  const handleSaveProfile = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    setMessage('');
    try {
      let finalPhotoData = profilePicBase64 || auth.currentUser.photoURL;

      await updateProfile(auth.currentUser, {
        displayName: editName
      });

      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        await updateDoc(userDocRef, {
          displayName: editName,
          photoURL: finalPhotoData,
          updatedAt: new Date().toISOString()
        });
      } else {
        await setDoc(userDocRef, {
          email: auth.currentUser.email,
          displayName: editName,
          photoURL: finalPhotoData,
          createdAt: new Date().toISOString()
        });
      }

      setUser({ ...auth.currentUser, displayName: editName, photoURL: finalPhotoData });
      setMessage('Profile updated successfully!');
      setTimeout(() => setEditMode(false), 1500);
    } catch (error: any) {
      setMessage('Error updating profile: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="min-h-screen bg-[#FAF5F1] flex items-center justify-center">Loading...</div>;
  }

  const isEmailVerified = user?.emailVerified || user?.providerData.some((p: any) => p.providerId === 'google.com');
  return (
    <div className="flex h-screen bg-[#FAF5F1] overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className={`${sidebarExpanded ? 'w-64' : 'w-20'} transition-all duration-300 bg-white border-r border-gray-200 hidden md:flex flex-col relative z-20 shadow-sm overflow-hidden`}>
        <div className="p-6">
          <button onClick={() => setSidebarExpanded(!sidebarExpanded)} className="flex items-center gap-2 group mx-auto md:mx-0 w-full">
            <SaturnLogo className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform shrink-0" />
            {sidebarExpanded && <span className="font-extrabold text-xl tracking-tight text-slate-900 font-ulm truncate">Saturn</span>}
          </button>
        </div>
        
        <nav className="flex-1 px-3 space-y-2 mt-4">
          <button 
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3 ${sidebarExpanded ? 'px-4' : 'justify-center'} py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'home' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
            title="Dashboard"
          >
            <LayoutDashboard className="w-5 h-5 shrink-0" />
            {sidebarExpanded && <span className="truncate">Dashboard</span>}
          </button>
          
          <button 
            onClick={() => setActiveTab('billing')}
            className={`w-full flex items-center gap-3 ${sidebarExpanded ? 'px-4' : 'justify-center'} py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'billing' ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
            title="Billing"
          >
            <CreditCard className="w-5 h-5 shrink-0" />
            {sidebarExpanded && <span className="truncate">Billing</span>}
          </button>
        </nav>
        
        <div className="p-4 border-t border-gray-100">
          <div className="relative">
            <button 
              onClick={() => setProfileOpen(!profileOpen)}
              className={`w-full flex items-center gap-3 ${sidebarExpanded ? 'px-4' : 'justify-center'} py-3 rounded-xl hover:bg-gray-50 transition-colors text-left`}
              title="Account Settings"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 overflow-hidden shrink-0 flex items-center justify-center">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-4 h-4 text-blue-600" />
                )}
              </div>
              {sidebarExpanded && (
                <div className="overflow-hidden flex-1">
                  <p className="text-sm font-bold text-gray-900 truncate">{user.displayName || 'Account'}</p>
                </div>
              )}
            </button>
            
            {profileOpen && (
              <div className="absolute bottom-full left-0 w-full mb-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 animate-in fade-in slide-in-from-bottom-2">
                <button 
                  onClick={() => { setEditMode(true); setProfileOpen(false); }}
                  className="w-full flex items-center gap-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 p-3 rounded-xl transition-colors text-left font-semibold"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 text-sm text-red-600 hover:bg-red-50 p-3 rounded-xl transition-colors text-left font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto">
        
        {/* Subtle Glowing Aesthetic on Cream Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] opacity-60 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.25) 0%, rgba(59,130,246,0.05) 50%, transparent 80%)' }} />
        
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200 sticky top-0 z-20">
          <a href="/" className="flex items-center gap-2">
            <SaturnLogo className="w-6 h-6 text-blue-600" />
            <span className="font-extrabold text-lg tracking-tight text-slate-900 font-ulm">Saturn</span>
          </a>
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden"
          >
            {user.photoURL ? (
              <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-4 h-4 text-gray-400" />
            )}
          </button>
        </header>
        
        <div className="relative z-10 p-6 md:p-12 max-w-5xl mx-auto min-h-[calc(100vh-64px)] flex flex-col">
          
          {activeTab === 'home' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {!user.emailVerified ? (
                <div className="bg-white p-8 rounded-3xl shadow-xl max-w-lg w-full mx-auto text-center mt-20">
                  <h2 className="text-3xl font-extrabold text-slate-900 font-ulm mb-4">Verify your email</h2>
                  <p className="text-gray-600 mb-6">We sent an email to {user.email}. Please click the link inside to continue.</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button 
                      onClick={async () => {
                        try {
                          await sendEmailVerification(auth.currentUser!);
                          alert('Verification email sent!');
                        } catch (e: any) {
                          alert('Error: ' + e.message);
                        }
                      }}
                      className="bg-blue-600 text-white font-bold py-3 px-6 rounded-full hover:bg-blue-700 transition-colors"
                    >
                      Resend Email
                    </button>
                    <button 
                      onClick={async () => {
                        await auth.currentUser?.reload();
                        setUser({ ...user, emailVerified: auth.currentUser?.emailVerified });
                      }}
                      className="bg-white border border-gray-200 text-gray-700 font-bold py-3 px-6 rounded-full hover:bg-gray-50 transition-colors"
                    >
                      I've verified my email
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-10">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-ulm mb-2">
                    Welcome back, <span className="text-blue-600">{user.displayName ? user.displayName : user.email.split('@')[0]}</span>
                  </h1>
                  <p className="text-gray-600 text-lg mb-10">Here's an overview of your workspace.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex flex-col">
                      <h3 className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-2">Active Plan</h3>
                      <div className="text-2xl font-extrabold text-slate-900 mb-4">
                        {subscriptions.length > 0 ? (
                          <span className="text-green-600 flex items-center gap-2"><Check className="w-6 h-6"/> Active Subscription</span>
                        ) : (
                          <span className="text-gray-400">No active plan</span>
                        )}
                      </div>
                      <button onClick={() => setActiveTab('billing')} className="mt-auto text-blue-600 font-bold text-sm hover:underline text-left">Manage billing &rarr;</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 font-ulm">Billing</h1>
                  <p className="text-gray-600">Manage your subscription and billing details.</p>
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-slate-900 mb-2">Current Plan</h2>
                  {subscriptions.length > 0 ? (
                    <div>
                      <p className="text-gray-600 mb-6">You are currently subscribed to a premium plan.</p>
                      <div className="space-y-4">
                        {subscriptions.map(sub => (
                          <div key={sub.id} className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between border border-gray-100">
                            <div>
                              <p className="font-bold text-slate-900 flex items-center gap-2">
                                Saturn Plan <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full uppercase tracking-wide">Active</span>
                              </p>
                              <p className="text-sm text-gray-500">Subscribed on: {new Date(sub.createdAt).toLocaleDateString()}</p>
                              {sub.transactionId && <p className="text-xs text-gray-400 font-mono mt-1">TXN: {sub.transactionId}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-gray-600 mb-6">You currently have no active plan. Upgrade to unlock all features.</p>
                      <button onClick={() => setActiveTab('pricing')} className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
                        Upgrade Plan
                      </button>
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 p-8">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Need help?</h3>
                  <p className="text-sm text-gray-600">If you have any questions about your billing, please contact our support team.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setActiveTab('billing')} className="text-gray-400 hover:text-gray-900 transition-colors">
                  &larr; Back to Billing
                </button>
              </div>
              <PricingSection onSelectPlan={handleSelectPlan} />
            </div>
          )}

        </div>
      </main>

      {/* Edit Profile Modal (Shared) */}
      {editMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative border border-gray-100 animate-in zoom-in-95">
            <button 
              onClick={() => { setEditMode(false); setMessage(''); }}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold text-gray-900 mb-6 text-center">Edit Profile</h3>
            {message && (
              <div className={`p-3 rounded-xl mb-4 text-xs font-semibold ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                {message}
              </div>
            )}
            <div className="flex flex-col items-center gap-4 mb-6">
              <div 
                className="w-24 h-24 rounded-full border-2 border-gray-200 overflow-hidden relative group cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                {profilePicBase64 ? (
                  <img src={profilePicBase64} alt="Preview" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <User className="w-10 h-10 text-gray-400" />
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white drop-shadow-md" />
                </div>
              </div>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800"
              >
                Change Picture
              </button>
            </div>
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/50"
              />
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={handleSaveProfile}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-full text-sm transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Saving...' : <><Check className="w-4 h-4" /> Save Changes</>}
              </button>
              
              <button
                onClick={handlePasswordReset}
                className="w-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 font-bold py-3 rounded-full text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4" /> Reset Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
