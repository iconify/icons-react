import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gm-7qsu4k.css';
import '../../css/p/p4_f3bc_y.css';
import '../../css/y/y-tzrjbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gm-7qsu4k"/><path class="p4_f3bc_y"/><path class="y-tzrjbxj"/></g>`,
		"fallback": "kineticons:club-filled",
	});
}

export default Component;
