import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hq54tfbfn.css';
import '../../css/d/dylgpob7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="hq54tfbfn"/><path class="dylgpob7h"/></g>`,
		"fallback": "matita:mountain-snow",
	});
}

export default Component;
