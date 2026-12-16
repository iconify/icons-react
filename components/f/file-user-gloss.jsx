import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iwj5rcprz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iwj5rcprz"/>`,
		"fallback": "withicons:file-user-gloss",
	});
}

export default Component;
