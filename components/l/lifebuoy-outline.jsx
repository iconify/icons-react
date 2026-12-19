import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mff7lelkv.css';
import '../../css/w/wxhu54bow.css';
import '../../css/v/v10ceob9v.css';
import '../../css/r/rnkb0_b6b.css';
import '../../css/w/wpfvg22dd.css';
import '../../css/t/tgc-cw-0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mff7lelkv"/><path class="wxhu54bow"/><path class="v10ceob9v"/><path class="rnkb0_b6b"/><path class="wpfvg22dd"/><path class="tgc-cw-0p"/></g>`,
		"fallback": "fmicon:lifebuoy-outline",
	});
}

export default Component;
