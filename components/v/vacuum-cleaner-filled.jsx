import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wb254gb1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wb254gb1y"/>`,
		"fallback": "tabler:vacuum-cleaner-filled",
	});
}

export default Component;
