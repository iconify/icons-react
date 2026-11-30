import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t50u13bhc.css';
import '../../css/x/xdgau2blj.css';
import '../../css/w/w8n7905bv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t50u13bhc"/><path class="xdgau2blj"/><path class="w8n7905bv"/><path class="t50u13bhc"/></g>`,
		"fallback": "kineticons:cuboid-duotone",
	});
}

export default Component;
