import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/c/cr3iw90du.css';
import '../../css/j/j3j5pbled.css';
import '../../css/t/t4vj2_bfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y-bm-6g9s"/><path class="cr3iw90du"/><path class="j3j5pbled"/><path class="t4vj2_bfj"/></g>`,
		"fallback": "fmicon:directbox-default-2",
	});
}

export default Component;
