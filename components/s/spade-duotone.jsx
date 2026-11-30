import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j-lor0z4c.css';
import '../../css/o/oiu-3i4pj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j-lor0z4c"/><path class="oiu-3i4pj"/><path class="j-lor0z4c"/></g>`,
		"fallback": "kineticons:spade-duotone",
	});
}

export default Component;
