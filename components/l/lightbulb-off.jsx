import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x8_9mubkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x8_9mubkb"/>`,
		"fallback": "meteor-icons:lightbulb-off",
	});
}

export default Component;
