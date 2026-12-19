import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp7nbsbue.css';
import '../../css/f/f38mjgjfs.css';
import '../../css/y/yihfpg70c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gp7nbsbue"/><path class="f38mjgjfs"/><path class="yihfpg70c"/></g>`,
		"fallback": "fmicon:login-2",
	});
}

export default Component;
