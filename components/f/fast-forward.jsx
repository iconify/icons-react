import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k-j3lzbhz.css';
import '../../css/k/ka_nl7bph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k-j3lzbhz"/><path class="ka_nl7bph"/></g>`,
		"fallback": "matita:fast-forward",
	});
}

export default Component;
