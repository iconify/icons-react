import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o9kxdqbiz.css';
import '../../css/i/iw-2y62gf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o9kxdqbiz"/><path class="iw-2y62gf"/></g>`,
		"fallback": "kineticons:star-half-filled",
	});
}

export default Component;
