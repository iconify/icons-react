import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kcghl15ww.css';
import '../../css/k/k2vwrib6y.css';
import '../../css/k/kzu_k7xmm.css';
import '../../css/w/wm3e9-v1i.css';
import '../../css/h/h_cm74m9u.css';
import '../../css/c/c73dy0bvy.css';
import '../../css/q/q384kdw1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kcghl15ww"/><path class="k2vwrib6y"/><path class="kzu_k7xmm"/><path class="wm3e9-v1i"/><path class="h_cm74m9u"/><path class="c73dy0bvy"/><path class="q384kdw1e"/></g>`,
		"fallback": "fmicon:music-square-search-outline",
	});
}

export default Component;
