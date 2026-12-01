import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oq9-scb0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oq9-scb0z"/>`,
		"fallback": "tabler:frustum-filled",
	});
}

export default Component;
