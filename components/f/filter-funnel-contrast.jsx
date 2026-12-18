import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v9dpwobwb.css';
import '../../css/s/srtrwpbcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v9dpwobwb"/><path class="srtrwpbcp"/>`,
		"fallback": "pikaicons:filter-funnel-contrast",
	});
}

export default Component;
