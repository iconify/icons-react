import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qe52kqb2d.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/p/pnjmg5k0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qe52kqb2d"/><path class="dc5vknbtb"/><path class="pnjmg5k0g"/></g>`,
		"fallback": "fmicon:wallet-2-broken",
	});
}

export default Component;
