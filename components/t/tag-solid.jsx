import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iwmnn8bzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iwmnn8bzf"/>`,
		"fallback": "pikaicons:tag-solid",
	});
}

export default Component;
