import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j0gp4xr9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j0gp4xr9n"/>`,
		"fallback": "meteor-icons:lightbulb",
	});
}

export default Component;
