import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lk1u_1ayf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lk1u_1ayf"/>`,
		"fallback": "meteor-icons:chevrons-down",
	});
}

export default Component;
