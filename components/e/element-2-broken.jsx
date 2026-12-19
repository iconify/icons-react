import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng0pzovye.css';
import '../../css/y/yiqowwbtk.css';
import '../../css/f/f8pd37bfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ng0pzovye"/><path class="yiqowwbtk"/><path class="f8pd37bfv"/></g>`,
		"fallback": "fmicon:element-2-broken",
	});
}

export default Component;
