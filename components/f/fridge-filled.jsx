import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i-sc3gecf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i-sc3gecf"/>`,
		"fallback": "tabler:fridge-filled",
	});
}

export default Component;
