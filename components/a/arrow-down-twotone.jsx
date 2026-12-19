import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e0-o86q6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e0-o86q6r"/>`,
		"fallback": "fmicon:arrow-down-twotone",
	});
}

export default Component;
