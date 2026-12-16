import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kjyb7sp5h.css';
import '../../css/c/cq5d-pblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kjyb7sp5h wm-k"/><path class="cq5d-pblq wm-a"/></g>`,
		"fallback": "withicons:wreath",
	});
}

export default Component;
