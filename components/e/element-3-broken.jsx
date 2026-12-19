import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiqowwbtk.css';
import '../../css/f/f8pd37bfv.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/p/pg0zff7ln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yiqowwbtk"/><path class="f8pd37bfv"/><path class="jbxlrgbvx"/><path class="pg0zff7ln"/></g>`,
		"fallback": "fmicon:element-3-broken",
	});
}

export default Component;
