import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g77gbabdu.css';
import '../../css/p/peohc2b3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g77gbabdu"/><path class="peohc2b3c"/><path class="g77gbabdu"/></g>`,
		"fallback": "kineticons:toggle-on-duotone",
	});
}

export default Component;
