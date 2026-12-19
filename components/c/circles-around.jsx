import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubb5m2rmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubb5m2rmj"/>`,
		"fallback": "qingicon:circles-around",
	});
}

export default Component;
