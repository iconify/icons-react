import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vku6uw8xj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vku6uw8xj"/>`,
		"fallback": "qingicon:chevron-double-up-l",
	});
}

export default Component;
