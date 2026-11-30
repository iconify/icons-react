import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tabbq1bxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tabbq1bxw"/>`,
		"fallback": "kineticons:astro-logo-filled",
	});
}

export default Component;
