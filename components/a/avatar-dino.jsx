import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b45regz4b.css';
import '../../css/c/cco1srbaw.css';
import '../../css/o/oz1vzfbwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b45regz4b"/><circle class="cco1srbaw"/><path class="oz1vzfbwv"/></g>`,
		"fallback": "withicons:avatar-dino",
	});
}

export default Component;
