import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/soo78oz9i.css';
import '../../css/a/a444twkmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="soo78oz9i"/><path class="soo78oz9i"/><path class="a444twkmy"/></g>`,
		"fallback": "kineticons:mountain-snow-duotone",
	});
}

export default Component;
