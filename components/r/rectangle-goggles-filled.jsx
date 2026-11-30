import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m927nl98y.css';
import '../../css/g/gx_xkentc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m927nl98y"/><path class="gx_xkentc"/></g>`,
		"fallback": "kineticons:rectangle-goggles-filled",
	});
}

export default Component;
