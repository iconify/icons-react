import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x8mbxfb0j.css';
import '../../css/d/date3hn8d.css';
import '../../css/p/p084yna5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="x8mbxfb0j"/><path class="date3hn8d"/><path class="p084yna5d"/></g>`,
		"fallback": "matita:flask-conical",
	});
}

export default Component;
