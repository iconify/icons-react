import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/px18sdbdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="px18sdbdx"/>`,
		"fallback": "qingicon:filter-funnel-off",
	});
}

export default Component;
