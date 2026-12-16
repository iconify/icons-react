import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ke_x7ubov.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ke_x7ubov"/>`,
		"fallback": "selfhst:silentsuite-dark",
	});
}

export default Component;
