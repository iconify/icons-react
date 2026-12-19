import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nw2lui83y.css';
import '../../css/u/ucypqc7cg.css';
import '../../css/z/zqfimdxwz.css';
import '../../css/f/f6-4_1-jm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nw2lui83y"/><path class="ucypqc7cg"/><path class="zqfimdxwz"/><path class="f6-4_1-jm"/></g>`,
		"fallback": "fmicon:logout-2-broken",
	});
}

export default Component;
