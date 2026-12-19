import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v4jmx9w9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v4jmx9w9l"/>`,
		"fallback": "qingicon:square-chevron-up-right-down-left",
	});
}

export default Component;
