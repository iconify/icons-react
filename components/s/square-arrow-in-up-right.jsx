import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rzjeq1b3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rzjeq1b3u"/>`,
		"fallback": "qingicon:square-arrow-in-up-right",
	});
}

export default Component;
