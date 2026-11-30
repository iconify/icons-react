import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/prdo9rb7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="prdo9rb7a"/>`,
		"fallback": "kineticons:devpost-logo-filled",
	});
}

export default Component;
