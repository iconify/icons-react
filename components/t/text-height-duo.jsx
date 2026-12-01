import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jozokubui.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l8uj6_bcy.css';
import '../../css/n/nj4trvbzr.css';
import '../../css/n/n9os_vbee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jozokubui secondary"/><g class="dt0cm9dhy primary"><path class="l8uj6_bcy"/><path class="nj4trvbzr"/><path class="n9os_vbee"/></g>`,
		"fallback": "iconaut:text-height-duo",
	});
}

export default Component;
