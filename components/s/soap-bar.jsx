import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z2mx0qbqn.css';
import '../../css/l/l4jcr1bdv.css';
import '../../css/r/rko-1-18p.css';
import '../../css/w/w02qmxbvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="z2mx0qbqn"/><circle class="l4jcr1bdv"/><circle class="rko-1-18p"/><circle class="w02qmxbvv"/></g>`,
		"fallback": "nodo:soap-bar",
	});
}

export default Component;
