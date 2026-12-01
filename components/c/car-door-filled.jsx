import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hdkghvkxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hdkghvkxp"/>`,
		"fallback": "tabler:car-door-filled",
	});
}

export default Component;
