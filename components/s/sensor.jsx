import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v500xbc1j.css';
import '../../css/t/tq_oz-bos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="v500xbc1j"/><path class="tq_oz-bos"/></g>`,
		"fallback": "nodo:sensor",
	});
}

export default Component;
