import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oox1wtjee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oox1wtjee"/>`,
		"fallback": "withicons:book-heart-gloss",
	});
}

export default Component;
