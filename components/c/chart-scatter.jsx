import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/ziarm8bsy.css';
import '../../css/k/kn_ss3k4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ziarm8bsy"/><path class="kn_ss3k4n"/></g>`,
		"fallback": "matita:chart-scatter",
	});
}

export default Component;
