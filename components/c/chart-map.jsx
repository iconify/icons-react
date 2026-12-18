import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sln_sxyrf.css';
import '../../css/l/lu1yo6pva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sln_sxyrf"/><path class="lu1yo6pva"/><line x1="12.5" x2="18.5" y1="11.5" y2="14"/></g>`,
		"fallback": "nodo:chart-map",
	});
}

export default Component;
