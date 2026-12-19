import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/viab__bvh.css';
import '../../css/p/pwk5fre5q.css';
import '../../css/q/q2rxmacnc.css';
import '../../css/z/z_-gpv0fe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="viab__bvh"/><path class="pwk5fre5q"/><path class="q2rxmacnc"/><path class="z_-gpv0fe"/></g>`,
		"fallback": "fmicon:bag-tick-2-twotone",
	});
}

export default Component;
