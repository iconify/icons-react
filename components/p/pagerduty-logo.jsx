import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x-y2__hwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x-y2__hwq"/>`,
		"fallback": "kineticons:pagerduty-logo",
	});
}

export default Component;
