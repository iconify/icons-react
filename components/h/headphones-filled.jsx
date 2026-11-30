import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t3-gqfpec.css';
import '../../css/o/o-a0p1r2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t3-gqfpec"/><path class="o-a0p1r2m"/></g>`,
		"fallback": "kineticons:headphones-filled",
	});
}

export default Component;
