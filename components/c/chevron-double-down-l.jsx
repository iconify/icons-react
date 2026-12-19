import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qn2qam6pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qn2qam6pi"/>`,
		"fallback": "qingicon:chevron-double-down-l",
	});
}

export default Component;
