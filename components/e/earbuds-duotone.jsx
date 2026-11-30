import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d46a-1tlf.css';
import '../../css/n/necyhjw-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d46a-1tlf"/><path class="necyhjw-d"/><path class="d46a-1tlf"/><path class="necyhjw-d"/></g>`,
		"fallback": "kineticons:earbuds-duotone",
	});
}

export default Component;
