import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rktr4vtur.css';
import '../../css/m/mmnx0xu5n.css';
import '../../css/u/u31p8n0cs.css';
import '../../css/a/ae2sjlhli.css';
import '../../css/m/ma_hk2b8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rktr4vtur"/><path class="mmnx0xu5n"/><path class="u31p8n0cs"/><path class="ae2sjlhli"/><path class="ma_hk2b8j"/></g>`,
		"fallback": "fmicon:truck-outline",
	});
}

export default Component;
