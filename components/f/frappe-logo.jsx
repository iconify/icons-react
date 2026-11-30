import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kon941b2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kon941b2e"/>`,
		"fallback": "kineticons:frappe-logo",
	});
}

export default Component;
