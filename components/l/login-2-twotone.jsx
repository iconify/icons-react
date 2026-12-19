import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp7nbsbue.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/f38mjgjfs.css';
import '../../css/r/rypt6pb6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gp7nbsbue"/><g class="n52mgrb1s"><path class="f38mjgjfs"/><path class="rypt6pb6q"/></g></g>`,
		"fallback": "fmicon:login-2-twotone",
	});
}

export default Component;
