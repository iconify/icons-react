import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uj0k7jkdr.css';
import '../../css/j/j-hx2w-si.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uj0k7jkdr"/><path class="uj0k7jkdr"/><path class="j-hx2w-si"/></g>`,
		"fallback": "kineticons:captions-duotone",
	});
}

export default Component;
