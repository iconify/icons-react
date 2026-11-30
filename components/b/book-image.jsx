import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pr9prub_n.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/g/g4l3scc8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pr9prub_n"/><path class="ot8yzyb7e"/><path class="g4l3scc8i"/></g>`,
		"fallback": "kineticons:book-image",
	});
}

export default Component;
