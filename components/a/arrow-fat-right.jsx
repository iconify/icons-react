import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p0tz59b5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p0tz59b5s"/>`,
		"fallback": "qingicon:arrow-fat-right",
	});
}

export default Component;
