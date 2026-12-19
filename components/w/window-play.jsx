import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldg6leb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldg6leb9g"/>`,
		"fallback": "qingicon:window-play",
	});
}

export default Component;
