import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n88u7iw6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n88u7iw6r"/>`,
		"fallback": "tabler:hexagonal-pyramid-filled",
	});
}

export default Component;
