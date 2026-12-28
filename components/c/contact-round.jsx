import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p1mkbdr_s.css';
import '../../css/o/o8gwj0g9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p1mkbdr_s"/><path class="o8gwj0g9q"/></g>`,
		"fallback": "vadivam:contact-round",
	});
}

export default Component;
