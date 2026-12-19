import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d0h8lhbuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d0h8lhbuh"/>`,
		"fallback": "qingicon:arrow-fat-left-line",
	});
}

export default Component;
