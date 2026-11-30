import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n_oazkbgu.css';
import '../../css/a/a0j7c0beb.css';
import '../../css/s/syu60vbzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n_oazkbgu"/><path class="n_oazkbgu"/><path class="a0j7c0beb"/><path class="syu60vbzu"/></g>`,
		"fallback": "kineticons:backspace-duotone",
	});
}

export default Component;
