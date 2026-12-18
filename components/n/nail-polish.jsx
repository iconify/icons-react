import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t91fbzb4n.css';
import '../../css/m/m6o_o7bik.css';
import '../../css/h/hhvabtu2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t91fbzb4n"/><rect class="m6o_o7bik"/><path class="hhvabtu2m"/></g>`,
		"fallback": "nodo:nail-polish",
	});
}

export default Component;
