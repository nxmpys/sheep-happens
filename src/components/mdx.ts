/**
 * Components available inside every MDX page without importing them.
 * Editors write <ChangeExplorer />, <Pending why="…" />, etc. directly.
 */
import AddonDetail from './guide/AddonDetail.astro';
import AddonLink from './guide/AddonLink.astro';
import BuildCard from './guide/BuildCard.astro';
import BuildExplorer from './guide/BuildExplorer.astro';
import SpecBuilds from './guide/SpecBuilds.astro';
import BuildLink from './guide/BuildLink.astro';
import Callout from './guide/Callout.astro';
import CampBuffs from './guide/CampBuffs.astro';
import CheatSheet from './guide/CheatSheet.astro';
import ChangeExplorer from './guide/ChangeExplorer.astro';
import ChangeSummaryList from './guide/ChangeSummaryList.astro';
import ChangelogList from './guide/ChangelogList.astro';
import CheckGroup from './guide/CheckGroup.astro';
import CheckItem from './guide/CheckItem.astro';
import Checklist from './guide/Checklist.astro';
import ClassQuestList from './guide/ClassQuestList.astro';
import CommunityBuilds from './guide/CommunityBuilds.astro';
import CritCalculator from './guide/CritCalculator.astro';
import HitCalculator from './guide/HitCalculator.astro';
import GoldCalculator from './guide/GoldCalculator.astro';
import Evidence from './guide/Evidence.astro';
import FactList from './guide/FactList.astro';
import FactionFilter from './guide/FactionFilter.astro';
import Faq from './guide/Faq.astro';
import Glossary from './guide/Glossary.astro';
import FaqItem from './guide/FaqItem.astro';
import Highlight from './guide/Highlight.astro';
import Highlights from './guide/Highlights.astro';
import GuideMosaic from './guide/GuideMosaic.astro';
import HubCards from './guide/HubCards.astro';
import ItemCards from './guide/ItemCards.astro';
import PreBisTable from './guide/PreBisTable.astro';
import LevelingSpells from './guide/LevelingSpells.astro';
import LegacyBuildCard from './guide/LegacyBuildCard.astro';
import LegacyPerks from './guide/LegacyPerks.astro';
import LibraryBooks from './guide/LibraryBooks.astro';
import MilestoneMap from './guide/MilestoneMap.astro';
import Notices from './guide/Notices.astro';
import PageLink from './guide/PageLink.astro';
import Pending from './guide/Pending.astro';
import Priority from './guide/Priority.astro';
import ProfessionDetail from './guide/ProfessionDetail.astro';
import ProfessionPairs from './guide/ProfessionPairs.astro';
import ProfessionPicks from './guide/ProfessionPicks.astro';
import ProfessionTable from './guide/ProfessionTable.astro';
import QuestionCards from './guide/QuestionCards.astro';
import RaceCards from './guide/RaceCards.astro';
import RacePicks from './guide/RacePicks.astro';
import ScrollGuide from './guide/ScrollGuide.astro';
import SourceRefs from './guide/SourceRefs.astro';
import SourcesTable from './guide/SourcesTable.astro';
import SpecCards from './guide/SpecCards.astro';
import SpellStrong from './guide/SpellStrong.astro';
import StatusBadge from './guide/StatusBadge.astro';
import StatusLegend from './guide/StatusLegend.astro';
import TalentCalculator from './guide/TalentCalculator.astro';
import WatchList from './guide/WatchList.astro';
import Chain from './learn/Chain.astro';
import HCard from './learn/HCard.astro';
import HScroll from './learn/HScroll.astro';
import MageIntro from './learn/MageIntro.astro';
import Stack from './learn/Stack.astro';
import StackCard from './learn/StackCard.astro';
import Pick from './learn/Pick.astro';
import Picker from './learn/Picker.astro';
import Pieces from './learn/Pieces.astro';
import PointSplitter from './learn/PointSplitter.astro';
import RaceStrip from './learn/RaceStrip.astro';
import SpellBar from './learn/SpellBar.astro';
import SpellIcons from './learn/SpellIcons.astro';
import SpecVerdict from './learn/SpecVerdict.astro';
import Tile from './learn/Tile.astro';
import Tiles from './learn/Tiles.astro';
import Toolkit from './learn/Toolkit.astro';
import TreeCompare from './learn/TreeCompare.astro';
import TreeIntro from './learn/TreeIntro.astro';
import AoeArena from './learn/AoeArena.astro';
import AoeKit from './learn/AoeKit.astro';
import SpotFinder from './learn/SpotFinder.astro';
import Spellbook from './guide/Spellbook.astro';
import Table from './ui/Table.astro';
import WeeklyChanges from './guide/WeeklyChanges.astro';

export const mdxComponents = {
  table: Table,
  // Bold spell names become tooltip triggers (see SpellStrong.astro).
  strong: SpellStrong,
  Chain,
  HCard,
  HScroll,
  MageIntro,
  Stack,
  StackCard,
  Pick,
  Picker,
  Pieces,
  PointSplitter,
  RaceStrip,
  SpellBar,
  SpellIcons,
  SpecVerdict,
  Tile,
  Tiles,
  Toolkit,
  TreeCompare,
  TreeIntro,
  AoeArena,
  AoeKit,
  SpotFinder,
  AddonDetail,
  AddonLink,
  BuildCard,
  BuildExplorer,
  SpecBuilds,
  BuildLink,
  Callout,
  CampBuffs,
  CheatSheet,
  ChangeExplorer,
  ChangeSummaryList,
  ChangelogList,
  CheckGroup,
  CheckItem,
  Checklist,
  ClassQuestList,
  CommunityBuilds,
  CritCalculator,
  HitCalculator,
  GoldCalculator,
  Evidence,
  FactList,
  FactionFilter,
  Faq,
  FaqItem,
  Glossary,
  Highlight,
  Highlights,
  GuideMosaic,
  HubCards,
  ItemCards,
  PreBisTable,
  LevelingSpells,
  LegacyBuildCard,
  LegacyPerks,
  LibraryBooks,
  MilestoneMap,
  Notices,
  PageLink,
  Pending,
  Priority,
  ProfessionDetail,
  ProfessionPairs,
  ProfessionPicks,
  ProfessionTable,
  QuestionCards,
  RaceCards,
  RacePicks,
  ScrollGuide,
  SourceRefs,
  SourcesTable,
  SpecCards,
  Spellbook,
  Status: StatusBadge,
  StatusLegend,
  TalentCalculator,
  WatchList,
  WeeklyChanges,
};
