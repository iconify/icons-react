import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tpua3ub9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tpua3ub9v"/>`,
		"fallback": "qingicon:filter-funnel-minus",
	});
}

export default Component;
