import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fl-woob8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fl-woob8r"/>`,
		"fallback": "meteor-icons:underline",
	});
}

export default Component;
