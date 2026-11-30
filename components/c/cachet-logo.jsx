import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zco01bc_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zco01bc_e"/>`,
		"fallback": "kineticons:cachet-logo",
	});
}

export default Component;
