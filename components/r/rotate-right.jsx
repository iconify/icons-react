import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/ffv-oj3ge.css';
import '../../css/z/zuc71qykr.css';
import '../../css/i/i6xm63b5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ffv-oj3ge"/><path class="zuc71qykr"/><path class="i6xm63b5j"/></g>`,
		"fallback": "fmicon:rotate-right",
	});
}

export default Component;
