import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vwtxy-bwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vwtxy-bwf"/>`,
		"fallback": "qingicon:calendar-tomorrow",
	});
}

export default Component;
