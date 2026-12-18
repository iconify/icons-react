import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ty_n2rkwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ty_n2rkwm"/>`,
		"fallback": "pikaicons:music-beam-note",
	});
}

export default Component;
