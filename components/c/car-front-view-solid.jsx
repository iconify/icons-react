import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jolq3zbjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="jolq3zbjp"/>`,
		"fallback": "pikaicons:car-front-view-solid",
	});
}

export default Component;
