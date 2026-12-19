import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mrqo1e4cf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mrqo1e4cf"/>`,
		"fallback": "qingicon:star-8-star",
	});
}

export default Component;
