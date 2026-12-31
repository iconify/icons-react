import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e3zq_lbqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e3zq_lbqa"/>`,
		"fallback": "lucide:arrows-out-vertical-in-horizontal",
	});
}

export default Component;
