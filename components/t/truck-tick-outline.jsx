import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a48d0bb3t.css';
import '../../css/r/rfal0jx0u.css';
import '../../css/u/u31p8n0cs.css';
import '../../css/a/ae2sjlhli.css';
import '../../css/m/ma_hk2b8j.css';
import '../../css/g/gal0g4bra.css';
import '../../css/j/j8stsab0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a48d0bb3t"/><path class="rfal0jx0u"/><path class="u31p8n0cs"/><path class="ae2sjlhli"/><path class="ma_hk2b8j"/><path class="gal0g4bra"/><path class="j8stsab0j"/></g>`,
		"fallback": "fmicon:truck-tick-outline",
	});
}

export default Component;
