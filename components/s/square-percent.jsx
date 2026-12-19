import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kd9ub4bhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kd9ub4bhg"/>`,
		"fallback": "qingicon:square-percent",
	});
}

export default Component;
