import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fda9xomry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fda9xomry"/>`,
		"fallback": "qingicon:diamond-circle-cross-line",
	});
}

export default Component;
