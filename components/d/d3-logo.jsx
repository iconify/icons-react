import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flx4ohb_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="flx4ohb_i"/>`,
		"fallback": "kineticons:d3-logo",
	});
}

export default Component;
