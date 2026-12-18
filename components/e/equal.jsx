import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlfa6gtiu.css';
import '../../css/z/zhjf1emmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qlfa6gtiu"/><path class="zhjf1emmr"/></g>`,
		"fallback": "biskit:equal",
	});
}

export default Component;
