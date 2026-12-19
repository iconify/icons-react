import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erq4axbio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erq4axbio"/>`,
		"fallback": "siunta:ship-delivery",
	});
}

export default Component;
