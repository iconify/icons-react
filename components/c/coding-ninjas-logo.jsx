import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hjpv8bcvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hjpv8bcvy"/>`,
		"fallback": "kineticons:coding-ninjas-logo",
	});
}

export default Component;
