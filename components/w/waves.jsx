import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pu_3dqbwq.css';
import '../../css/z/z_-ss7bdv.css';
import '../../css/f/futrzuzcu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pu_3dqbwq"/><path class="z_-ss7bdv"/><path class="futrzuzcu"/></g>`,
		"fallback": "kineticons:waves",
	});
}

export default Component;
