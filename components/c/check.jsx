import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ac9hci3gc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ac9hci3gc"/>`,
		"fallback": "nodo:check",
	});
}

export default Component;
