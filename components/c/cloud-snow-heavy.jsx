import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ojxtg4rze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ojxtg4rze"/>`,
		"fallback": "qingicon:cloud-snow-heavy",
	});
}

export default Component;
