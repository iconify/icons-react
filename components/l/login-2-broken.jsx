import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f38mjgjfs.css';
import '../../css/y/yihfpg70c.css';
import '../../css/n/nw2lui83y.css';
import '../../css/u/ucypqc7cg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f38mjgjfs"/><path class="yihfpg70c"/><path class="nw2lui83y"/><path class="ucypqc7cg"/></g>`,
		"fallback": "fmicon:login-2-broken",
	});
}

export default Component;
