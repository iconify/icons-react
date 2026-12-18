import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yz_vz4boo.css';
import '../../css/o/oecch64td.css';
import '../../css/u/u640kac1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yz_vz4boo"/><path class="oecch64td"/><circle class="u640kac1e"/></g>`,
		"fallback": "nodo:capture-card",
	});
}

export default Component;
