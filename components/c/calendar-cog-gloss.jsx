import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f5t_z2b-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f5t_z2b-u"/>`,
		"fallback": "withicons:calendar-cog-gloss",
	});
}

export default Component;
