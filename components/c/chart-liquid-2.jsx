import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qp0ub0bry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qp0ub0bry"/>`,
		"fallback": "qingicon:chart-liquid-2",
	});
}

export default Component;
