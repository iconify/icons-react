import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkt20p7ex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dkt20p7ex"/>`,
		"fallback": "qingicon:chevron-double-down-left-l",
	});
}

export default Component;
