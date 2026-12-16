import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lze7sq5sq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lze7sq5sq"/>`,
		"fallback": "meteor-icons:cloud-rain",
	});
}

export default Component;
