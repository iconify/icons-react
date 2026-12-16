import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogbk7dbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogbk7dbjy"/>`,
		"fallback": "withicons:message-square-heart-gloss",
	});
}

export default Component;
