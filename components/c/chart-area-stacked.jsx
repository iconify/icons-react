import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/j/jx8ui2o8u.css';
import '../../css/e/ey6xmqboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><path class="jx8ui2o8u"/><path class="ey6xmqboi"/></g>`,
		"fallback": "nodo:chart-area-stacked",
	});
}

export default Component;
