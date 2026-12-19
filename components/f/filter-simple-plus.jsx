import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jsr1cqg-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jsr1cqg-d"/>`,
		"fallback": "qingicon:filter-simple-plus",
	});
}

export default Component;
