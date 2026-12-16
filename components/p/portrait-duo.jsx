import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/crry5-n9o.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dhghmsbxm.css';
import '../../css/r/rswdzqliu.css';
import '../../css/n/nxk3wn4qi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="crry5-n9o secondary"/><g class="dt0cm9dhy primary"><path class="dhghmsbxm"/><path class="rswdzqliu"/><path class="nxk3wn4qi"/></g>`,
		"fallback": "iconaut:portrait-duo",
	});
}

export default Component;
