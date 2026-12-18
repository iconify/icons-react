import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0pzkab0o.css';
import '../../css/z/zvjsm1cob.css';
import '../../css/s/sqyvj4dyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t0pzkab0o"/><path class="zvjsm1cob"/><path class="sqyvj4dyh"/></g>`,
		"fallback": "nodo:dentures",
	});
}

export default Component;
