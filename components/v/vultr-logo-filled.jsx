import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rgi2n-bzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rgi2n-bzw"/>`,
		"fallback": "kineticons:vultr-logo-filled",
	});
}

export default Component;
