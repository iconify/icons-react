import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gnhh723ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gnhh723ih"/>`,
		"fallback": "vadivam:arrow-big-up-dash",
	});
}

export default Component;
