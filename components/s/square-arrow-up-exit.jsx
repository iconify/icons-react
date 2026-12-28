import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vmt9j6q1l.css';
import '../../css/i/ikzjgpbgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vmt9j6q1l"/><path class="ikzjgpbgs"/></g>`,
		"fallback": "vadivam:square-arrow-up-exit",
	});
}

export default Component;
