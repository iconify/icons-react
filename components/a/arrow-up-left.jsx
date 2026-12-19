import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/km5-b6byx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="km5-b6byx"/>`,
		"fallback": "qingicon:arrow-up-left",
	});
}

export default Component;
