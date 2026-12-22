import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jjb6rf17j.css';
import '../../css/t/t4m1v0b2q.css';
import '../../css/x/xzb3jkb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jjb6rf17j"/><path class="t4m1v0b2q"/><path class="xzb3jkb-f"/></g>`,
		"fallback": "matita:euro",
	});
}

export default Component;
