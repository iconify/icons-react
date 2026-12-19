import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/a/aa4kl2b4t.css';
import '../../css/f/fqn3g7vwl.css';
import '../../css/u/uq8qj6g_o.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zvzbm6brk.css';
import '../../css/a/alk4_j1nk.css';
import '../../css/b/b_-zlqbuc.css';
import '../../css/z/z8r4y42lw.css';
import '../../css/i/iwflwnbwk.css';
import '../../css/u/ux3_inbzz.css';
import '../../css/n/na_rspayz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGN88OqchE" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="aa4kl2b4t"/><path class="fqn3g7vwl"/><path class="uq8qj6g_o"/></mask><g class="cuyn6tgcc"><g mask="url(#SVGN88OqchE)"><path class="zvzbm6brk"/><path class="alk4_j1nk"/><path class="b_-zlqbuc"/></g><path class="z8r4y42lw"/><path class="iwflwnbwk"/><path class="ux3_inbzz"/><path class="na_rspayz"/></g>`,
		"fallback": "fmicon:qr-code-bold",
	});
}

export default Component;
