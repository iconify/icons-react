import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdre5g_ef.css';
import '../../css/s/s8rjijbwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vdre5g_ef"/><path class="vdre5g_ef"/><path class="s8rjijbwi"/></g>`,
		"fallback": "kineticons:folder-check-duotone",
	});
}

export default Component;
