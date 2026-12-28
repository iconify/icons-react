import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ax27g9kyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ax27g9kyy"/>`,
		"fallback": "vadivam:user-round-question-mark",
	});
}

export default Component;
