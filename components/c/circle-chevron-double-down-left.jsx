import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pc3wlwbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pc3wlwbjj"/>`,
		"fallback": "qingicon:circle-chevron-double-down-left",
	});
}

export default Component;
