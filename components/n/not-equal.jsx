import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlfa6gtiu.css';
import '../../css/z/zhjf1emmr.css';
import '../../css/u/uqxl9pksx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qlfa6gtiu"/><path class="zhjf1emmr"/><path class="uqxl9pksx"/></g>`,
		"fallback": "biskit:not-equal",
	});
}

export default Component;
