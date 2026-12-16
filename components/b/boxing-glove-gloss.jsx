import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/odzbnw0de.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="odzbnw0de"/>`,
		"fallback": "withicons:boxing-glove-gloss",
	});
}

export default Component;
