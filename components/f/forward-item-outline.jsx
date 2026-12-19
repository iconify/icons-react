import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fk1441u4a.css';
import '../../css/d/dfkn0fbue.css';
import '../../css/t/t-g0yibba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fk1441u4a"/><path class="dfkn0fbue"/><path class="t-g0yibba"/></g>`,
		"fallback": "fmicon:forward-item-outline",
	});
}

export default Component;
