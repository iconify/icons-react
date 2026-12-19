import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nvr0o2b5g.css';
import '../../css/y/y2vkk_jky.css';
import '../../css/s/s4i51q-ia.css';
import '../../css/f/fvkjkxhav.css';
import '../../css/w/wm1sdy4dc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nvr0o2b5g"/><path class="y2vkk_jky"/><path class="s4i51q-ia"/><path class="fvkjkxhav"/><path class="wm1sdy4dc"/></g>`,
		"fallback": "fmicon:harmony-one-outline",
	});
}

export default Component;
