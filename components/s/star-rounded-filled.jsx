import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nev8w9b4e.css';
import '../../css/n/nc40g2d5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nev8w9b4e"/><path class="nc40g2d5x"/></g>`,
		"fallback": "kineticons:star-rounded-filled",
	});
}

export default Component;
