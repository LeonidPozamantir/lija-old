
export default function StaticBoard({ color } : { color: string }) {
  if (color === 'white') {
    return (
      <div className="lija_board">
        <div className="ljs black" id="a1" style={{ top: '448px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook white">
          </div>
        </div>
        <div className="ljs white" id="a2" style={{ top: '384px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="a3" style={{ top: '320px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="a4" style={{ top: '256px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="a5" style={{ top: '192px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="a6" style={{ top: '128px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="a7" style={{ top: '64px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="a8" style={{ top: '0px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook black">
          </div>
        </div>
        <div className="ljs white" id="b1" style={{ top: '448px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight white">
          </div>
        </div>
        <div className="ljs black" id="b2" style={{ top: '384px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="b3" style={{ top: '320px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="b4" style={{ top: '256px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="b5" style={{ top: '192px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="b6" style={{ top: '128px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="b7" style={{ top: '64px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="b8" style={{ top: '0px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight black">
          </div>
        </div>
        <div className="ljs black" id="c1" style={{ top: '448px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop white">
          </div>
        </div>
        <div className="ljs white" id="c2" style={{ top: '384px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="c3" style={{ top: '320px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="c4" style={{ top: '256px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="c5" style={{ top: '192px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="c6" style={{ top: '128px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="c7" style={{ top: '64px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="c8" style={{ top: '0px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop black">
          </div>
        </div>
        <div className="ljs white" id="d1" style={{ top: '448px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece queen white">
          </div>
        </div>
        <div className="ljs black" id="d2" style={{ top: '384px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="d3" style={{ top: '320px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="d4" style={{ top: '256px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="d5" style={{ top: '192px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="d6" style={{ top: '128px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="d7" style={{ top: '64px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="d8" style={{ top: '0px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece queen black">
          </div>
        </div>
        <div className="ljs black" id="e1" style={{ top: '448px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece king white">
          </div>
        </div>
        <div className="ljs white" id="e2" style={{ top: '384px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="e3" style={{ top: '320px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="e4" style={{ top: '256px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="e5" style={{ top: '192px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="e6" style={{ top: '128px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="e7" style={{ top: '64px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="e8" style={{ top: '0px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece king black">
          </div>
        </div>
        <div className="ljs white" id="f1" style={{ top: '448px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop white">
          </div>
        </div>
        <div className="ljs black" id="f2" style={{ top: '384px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="f3" style={{ top: '320px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="f4" style={{ top: '256px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="f5" style={{ top: '192px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="f6" style={{ top: '128px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="f7" style={{ top: '64px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="f8" style={{ top: '0px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop black">
          </div>
        </div>
        <div className="ljs black" id="g1" style={{ top: '448px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight white">
          </div>
        </div>
        <div className="ljs white" id="g2" style={{ top: '384px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="g3" style={{ top: '320px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="g4" style={{ top: '256px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="g5" style={{ top: '192px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="g6" style={{ top: '128px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="g7" style={{ top: '64px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="g8" style={{ top: '0px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight black">
          </div>
        </div>
        <div className="ljs white" id="h1" style={{ top: '448px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook white">
          </div>
        </div>
        <div className="ljs black" id="h2" style={{ top: '384px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="h3" style={{ top: '320px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="h4" style={{ top: '256px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="h5" style={{ top: '192px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="h6" style={{ top: '128px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="h7" style={{ top: '64px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="h8" style={{ top: '0px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook black">
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="lija_board">
        <div className="ljs black" id="h8" style={{ top: '448px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook black">
          </div>
        </div>
        <div className="ljs white" id="h7" style={{ top: '384px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="h6" style={{ top: '320px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="h5" style={{ top: '256px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="h4" style={{ top: '192px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="h3" style={{ top: '128px', left: '0px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="h2" style={{ top: '64px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="h1" style={{ top: '0px', left: '0px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook white">
          </div>
        </div>
        <div className="ljs white" id="g8" style={{ top: '448px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight black">
          </div>
        </div>
        <div className="ljs black" id="g7" style={{ top: '384px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="g6" style={{ top: '320px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="g5" style={{ top: '256px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="g4" style={{ top: '192px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="g3" style={{ top: '128px', left: '64px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="g2" style={{ top: '64px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="g1" style={{ top: '0px', left: '64px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight white">
          </div>
        </div>
        <div className="ljs black" id="f8" style={{ top: '448px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop black">
          </div>
        </div>
        <div className="ljs white" id="f7" style={{ top: '384px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="f6" style={{ top: '320px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="f5" style={{ top: '256px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="f4" style={{ top: '192px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="f3" style={{ top: '128px', left: '128px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="f2" style={{ top: '64px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="f1" style={{ top: '0px', left: '128px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop white">
          </div>
        </div>
        <div className="ljs white" id="e8" style={{ top: '448px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece king black">
          </div>
        </div>
        <div className="ljs black" id="e7" style={{ top: '384px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="e6" style={{ top: '320px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="e5" style={{ top: '256px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="e4" style={{ top: '192px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="e3" style={{ top: '128px', left: '192px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="e2" style={{ top: '64px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="e1" style={{ top: '0px', left: '192px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece king white">
          </div>
        </div>
        <div className="ljs black" id="d8" style={{ top: '448px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece queen black">
          </div>
        </div>
        <div className="ljs white" id="d7" style={{ top: '384px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="d6" style={{ top: '320px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="d5" style={{ top: '256px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="d4" style={{ top: '192px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="d3" style={{ top: '128px', left: '256px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="d2" style={{ top: '64px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="d1" style={{ top: '0px', left: '256px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece queen white">
          </div>
        </div>
        <div className="ljs white" id="c8" style={{ top: '448px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop black">
          </div>
        </div>
        <div className="ljs black" id="c7" style={{ top: '384px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="c6" style={{ top: '320px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="c5" style={{ top: '256px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="c4" style={{ top: '192px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="c3" style={{ top: '128px', left: '320px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="c2" style={{ top: '64px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="c1" style={{ top: '0px', left: '320px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece bishop white">
          </div>
        </div>
        <div className="ljs black" id="b8" style={{ top: '448px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight black">
          </div>
        </div>
        <div className="ljs white" id="b7" style={{ top: '384px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs black" id="b6" style={{ top: '320px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="b5" style={{ top: '256px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="b4" style={{ top: '192px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="b3" style={{ top: '128px', left: '384px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="b2" style={{ top: '64px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs white" id="b1" style={{ top: '0px', left: '384px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece knight white">
          </div>
        </div>
        <div className="ljs white" id="a8" style={{ top: '448px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook black">
          </div>
        </div>
        <div className="ljs black" id="a7" style={{ top: '384px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn black">
          </div>
        </div>
        <div className="ljs white" id="a6" style={{ top: '320px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="a5" style={{ top: '256px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="a4" style={{ top: '192px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs black" id="a3" style={{ top: '128px', left: '448px' }}>
          <div className="ljsi">
          </div>
        </div>
        <div className="ljs white" id="a2" style={{ top: '64px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece pawn white">
          </div>
        </div>
        <div className="ljs black" id="a1" style={{ top: '0px', left: '448px' }}>
          <div className="ljsi">
          </div>
          <div className="lija_piece rook white">
          </div>
        </div>
      </div>
    );
  }
}
