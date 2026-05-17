import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/feed.css';
import TrendingSingersModal from '../components/ui/TrendingSingersModal';
import HotBattlesModal from '../components/ui/HotBattlesModal';

interface BattleCard {
  id: string;
  title: string;
  leftName: string;
  rightName: string;
  leftFlag: string;
  rightFlag: string;
  votes: string;
  theme: 'orange' | 'blue';
}

interface SongCard {
  id: string;
  title: string;
  artist: string;
  videos: string;
  image: string;
  theme: 'purple' | 'blue';
}

const HOT_BATTLES: BattleCard[] = [
  {
    id: 'b1',
    title: 'Seoul Rap Clash',
    leftName: '95F',
    rightName: 'VS',
    leftFlag: '🇰🇷',
    rightFlag: '🇧🇷',
    votes: '8.7k VOTES',
    theme: 'orange',
  },
  {
    id: 'b2',
    title: 'US Team Flow',
    leftName: '99F',
    rightName: 'VS',
    leftFlag: '🇺🇸',
    rightFlag: '🇫🇷',
    votes: '7.6k VOTES',
    theme: 'blue',
  },
];

const VIRAL_SONGS: SongCard[] = [
  {
    id: 's1',
    title: 'Attention',
    artist: 'Charlie Puth',
    videos: '535 videos',
    image: '👩',
    theme: 'purple',
  },
  {
    id: 's2',
    title: 'Rush Hour',
    artist: 'Crush',
    videos: '439 videos',
    image: '🧑',
    theme: 'blue',
  },
];

function DiscoverEntryBar({
  icon,
  label,
  theme,
  onClick,
}: {
  icon: string;
  label: string;
  theme: 'orange' | 'pink' | 'blue';
  onClick?: () => void;
}) {
  return (
    <button className={`discover-entry-bar ${theme}`} onClick={onClick}>
      <span className="discover-entry-left">
        <span className="discover-entry-icon">{icon}</span>
        <span className="discover-entry-label">{label}</span>
      </span>
      <span className="discover-entry-arrow">›</span>
    </button>
  );
}

function BattleCardItem({ item }: { item: BattleCard }) {
  return (
    <div className={`discover-battle-card ${item.theme}`}>
      <div className="discover-battle-thumb">
        {item.theme === 'orange' ? '🧑‍🎤' : '🧑‍🎤'}
      </div>

      <div className="discover-battle-main">
        <div className="discover-battle-title">{item.title}</div>
        <div className="discover-battle-meta">
          <span>{item.leftName}</span>
          <span>{item.leftFlag}</span>
          <span className="discover-vs">VS</span>
          <span>{item.rightFlag}</span>
        </div>
      </div>

      <div className="discover-battle-votes">{item.votes}</div>
    </div>
  );
}

function SongCardItem({
  item,
  onClick,
}: {
  item: SongCard;
  onClick?: () => void;
}) {
  return (
    <div
      className={`discover-song-card ${item.theme}`}
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="discover-song-thumb">{item.image}</div>

      <div className="discover-song-main">
        <div className="discover-song-title">{item.title}</div>
        <div className="discover-song-artist">{item.artist}</div>
        <div className="discover-song-videos">▣ {item.videos}</div>
      </div>

      <div className="discover-song-right">{item.videos}</div>
    </div>
  );
}

export default function Search() {
  const navigate = useNavigate();
  const [showTrendingModal, setShowTrendingModal] = useState(false);
  const [showHotBattlesModal, setShowHotBattlesModal] = useState(false);

  return (
    <div className="search-screen discover-screen">
      <div className="discover-header">
        <div className="discover-title-wrap">
          <div className="discover-title">DISCOVER</div>
          <button onClick={() => navigate('/')} className="discover-close-btn">
            ˅
          </button>
        </div>

        <div className="discover-divider" />

        <div className="discover-entry-group">
          <div className="discover-live-status">
            <div className="discover-live-header">
              <div className="discover-live-title">🌎 GLOBAL LIVE STATUS</div>

              <div className="discover-live-badge">🔴 LIVE</div>
            </div>

            <div className="discover-live-grid">
              {[
                {
                  country: 'BRAZIL',
                  status: 'Rising ↗',
                  joined: '12.4K joined',
                  flag: '🇧🇷',
                },
                {
                  country: 'JAPAN',
                  status: 'On Fire ↗',
                  joined: '8.7K joined',
                  flag: '🇯🇵',
                },
                {
                  country: 'USA',
                  status: 'Trending ↗',
                  joined: '6.2K joined',
                  flag: '🇺🇸',
                },
              ].map((item) => (
                <div key={item.country} className="discover-live-card">
                  <div className="discover-live-flag">{item.flag}</div>

                  <div className="discover-live-country">{item.country}</div>

                  <div className="discover-live-status-text">{item.status}</div>

                  <div className="discover-live-joined">{item.joined}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="discover-body">
        <div className="discover-official-section">
          <div className="discover-official-header">
            <div className="discover-official-title">
              🎤 OFFICIAL KOKO TRACKS
            </div>

            <div className="discover-official-view">View All →</div>
          </div>

          <div className="discover-track-card">
            <div className="discover-track-image">🎙️</div>

            <div className="discover-track-content">
              <div className="discover-track-badge">🔴 LIVE AUDITION</div>

              <div className="discover-track-main-title">
                KOKO ORIGINAL #001
              </div>

              <div className="discover-track-sub-title">
                GLOBAL VOCAL MISSION
              </div>

              <div className="discover-track-stats">
                <span>👥 12.4K joined</span>
                <span>❤️ 84K votes</span>
                <span>🌎 72 countries</span>
              </div>

              <div className="discover-track-leading">👑 Brazil Leading</div>
            </div>

            <button
              className="discover-track-join-btn"
              onClick={() => navigate('/mr')}
            >
              🎤 JOIN
            </button>
          </div>
        </div>
        <div className="discover-section-label hot">★ HOT BATTLES</div>

        <div className="discover-list">
          {HOT_BATTLES.map((item) => (
            <SongCardItem
              key={item.id}
              item={item}
              onClick={() => navigate('/mr')}
            />
          ))}
        </div>

        <button className="discover-more-btn">View More</button>

        <div className="discover-section-label viral">● VIRAL SONGS</div>

        <div className="discover-list">
          {VIRAL_SONGS.map((item) => (
            <SongCardItem
              key={item.id}
              item={item}
              onClick={() => navigate('/mr')}
            />
          ))}
        </div>

        <button className="discover-more-btn">View More</button>
      </div>

      <TrendingSingersModal
        isOpen={showTrendingModal}
        onClose={() => setShowTrendingModal(false)}
      />

      <HotBattlesModal
        isOpen={showHotBattlesModal}
        onClose={() => setShowHotBattlesModal(false)}
      />
    </div>
  );
}
