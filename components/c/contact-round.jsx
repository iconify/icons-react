import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y2z_6rbfi.css';
import '../../css/x/xf49asb0x.css';
import '../../css/a/amkl5zr8q.css';
import '../../css/f/fu40c4b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y2z_6rbfi"/><path class="xf49asb0x"/><path class="amkl5zr8q"/><path class="fu40c4b0m"/></g>`,
		"fallback": "kubai-line:contact-round",
	});
}

export default Component;
