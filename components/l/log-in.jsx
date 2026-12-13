import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f40im9bvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f40im9bvp"/>`,
		"fallback": "meteor-icons:log-in",
	});
}

export default Component;
