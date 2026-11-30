import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u4tymacwu.css';
import '../../css/z/z_nb7i0ae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u4tymacwu"/><path class="u4tymacwu"/><path class="z_nb7i0ae"/></g>`,
		"fallback": "kineticons:key-round-duotone",
	});
}

export default Component;
