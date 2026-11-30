import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/icfz8gbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="icfz8gbpi"/>`,
		"fallback": "kineticons:hibernate-logo",
	});
}

export default Component;
