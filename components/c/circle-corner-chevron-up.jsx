import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqg-c0bag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqg-c0bag"/>`,
		"fallback": "qingicon:circle-corner-chevron-up",
	});
}

export default Component;
