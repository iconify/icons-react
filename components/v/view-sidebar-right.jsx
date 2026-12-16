import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tiw44op1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tiw44op1q"/>`,
		"fallback": "hugeicons:view-sidebar-right",
	});
}

export default Component;
