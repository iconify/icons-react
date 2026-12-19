import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gxq1b86fn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gxq1b86fn"/>`,
		"fallback": "qingicon:border-inner",
	});
}

export default Component;
