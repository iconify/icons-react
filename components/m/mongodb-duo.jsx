import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_2ln8bir.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zy42fv8-i.css';
import '../../css/e/epue4uboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_2ln8bir secondary"/><g class="dt0cm9dhy primary"><path class="zy42fv8-i"/><path class="epue4uboj"/></g>`,
		"fallback": "iconaut:mongodb-duo",
	});
}

export default Component;
