import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/au89rbb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="au89rbb1b"/>`,
		"fallback": "qingicon:3-hexagons-2",
	});
}

export default Component;
