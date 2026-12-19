import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lf9j9jiez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lf9j9jiez"/>`,
		"fallback": "qingicon:calendar-close",
	});
}

export default Component;
