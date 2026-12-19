import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ist9t6blf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ist9t6blf"/>`,
		"fallback": "qingicon:activation-function",
	});
}

export default Component;
