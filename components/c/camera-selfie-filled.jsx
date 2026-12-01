import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqo9sr7fl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqo9sr7fl"/>`,
		"fallback": "tabler:camera-selfie-filled",
	});
}

export default Component;
