import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jy24-cc2f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/advz55bqi.css';
import '../../css/n/n22oisb3y.css';
import '../../css/a/aw531p6wm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jy24-cc2f secondary"/><g class="dt0cm9dhy primary"><path class="advz55bqi"/><path class="n22oisb3y"/><path class="aw531p6wm"/></g>`,
		"fallback": "iconaut:linux-duo",
	});
}

export default Component;
