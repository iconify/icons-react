import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ems9mb6bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ems9mb6bu"/>`,
		"fallback": "qingicon:circle-dot-vert-line",
	});
}

export default Component;
