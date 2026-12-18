import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nip06c-bo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nip06c-bo"/>`,
		"fallback": "nodo:ai-code",
	});
}

export default Component;
