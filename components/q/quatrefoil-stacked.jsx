import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ocvmhx1sn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ocvmhx1sn"/>`,
		"fallback": "qingicon:quatrefoil-stacked",
	});
}

export default Component;
