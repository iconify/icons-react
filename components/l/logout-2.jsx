import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp7nbsbue.css';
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
		"content": `<g class="hntgybcog"><path class="gp7nbsbue"/><path class="zqfimdxwz"/><path class="f6-4_1-jm"/></g>`,
		"fallback": "fmicon:logout-2",
	});
}

export default Component;
