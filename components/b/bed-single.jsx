import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/qmnfak5sl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lvk83nb7b"/><path class="qmnfak5sl wm-a"/></g>`,
		"fallback": "withicons:bed-single",
	});
}

export default Component;
