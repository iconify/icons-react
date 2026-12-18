import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt2khwbft.css';
import '../../css/q/q12b1wb9h.css';
import '../../css/l/l5twcvbqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mt2khwbft"/><circle class="q12b1wb9h"/><path class="l5twcvbqs"/></g>`,
		"fallback": "nodo:grasshopper",
	});
}

export default Component;
