import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/suto-ppop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="suto-ppop"/><path class="suto-ppop"/></g>`,
		"fallback": "kineticons:cloudflare-one-one-one-one-logo-duotone",
	});
}

export default Component;
