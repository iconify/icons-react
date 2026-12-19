import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtaeqzboq.css';
import '../../css/y/ywa1l_bxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xtaeqzboq"/><path class="ywa1l_bxk"/></g>`,
		"fallback": "fmicon:battery-empty",
	});
}

export default Component;
