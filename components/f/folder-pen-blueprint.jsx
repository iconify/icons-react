import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ep6w9jbus.css';
import '../../css/k/kxl0y5byk.css';
import '../../css/g/gduk2obks.css';
import '../../css/k/k6t8w8big.css';
import '../../css/t/tv2fy5n0n.css';
import '../../css/j/j8gx62wko.css';
import '../../css/w/wdofi-bnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ep6w9jbus wm-deco"/><path class="kxl0y5byk wm-deco"/><path class="gduk2obks wm-deco"/><path class="k6t8w8big wm-k"/><path class="tv2fy5n0n wm-s"/><path class="j8gx62wko wm-k"/><path class="wdofi-bnf wm-s"/></g>`,
		"fallback": "withicons:folder-pen-blueprint",
	});
}

export default Component;
