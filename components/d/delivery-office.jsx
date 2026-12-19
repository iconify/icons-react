import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jm5kzbchf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jm5kzbchf"/>`,
		"fallback": "siunta:delivery-office",
	});
}

export default Component;
