import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/armlh6bop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="armlh6bop"/>`,
		"fallback": "tabler:browser-x-filled",
	});
}

export default Component;
