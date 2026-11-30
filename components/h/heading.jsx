import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x537r-bhs.css';
import '../../css/p/pxm31nsma.css';
import '../../css/i/i4qhi8b3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x537r-bhs"/><path class="pxm31nsma"/><path class="i4qhi8b3h"/></g>`,
		"fallback": "kineticons:heading",
	});
}

export default Component;
