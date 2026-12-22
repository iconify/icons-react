import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/htn6i9b_m.css';
import '../../css/k/k43m5ibjz.css';
import '../../css/w/wg8rm1cao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="htn6i9b_m"/><path class="k43m5ibjz"/><path class="wg8rm1cao"/></g>`,
		"fallback": "matita:move-down",
	});
}

export default Component;
