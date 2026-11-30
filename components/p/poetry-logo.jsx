import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/shg8c67xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="shg8c67xf"/>`,
		"fallback": "kineticons:poetry-logo",
	});
}

export default Component;
