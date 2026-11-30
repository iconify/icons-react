import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fhm_9qb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fhm_9qb1o"/>`,
		"fallback": "kineticons:k3s-logo",
	});
}

export default Component;
