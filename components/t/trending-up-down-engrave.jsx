import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wh7yfdbsx.css';
import '../../css/v/v5kqweb0y.css';
import '../../css/s/s1vme2b7t.css';
import '../../css/e/e0sfeqbod.css';
import '../../css/l/lqgsg9bmz.css';
import '../../css/k/kdmh2jbsh.css';
import '../../css/c/cnl0pfbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wh7yfdbsx wm-k"/><path class="v5kqweb0y wm-a"/><path class="s1vme2b7t wm-shadow"/><path class="e0sfeqbod wm-k"/><path class="lqgsg9bmz wm-a"/><path class="kdmh2jbsh wm-k"/><path class="cnl0pfbsc wm-a"/></g>`,
		"fallback": "withicons:trending-up-down-engrave",
	});
}

export default Component;
