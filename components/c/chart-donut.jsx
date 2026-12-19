import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k1mgt7yfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k1mgt7yfu"/>`,
		"fallback": "qingicon:chart-donut",
	});
}

export default Component;
