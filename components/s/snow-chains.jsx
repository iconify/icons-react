import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqdo5go7o.css';
import '../../css/k/kbu01dcge.css';
import '../../css/t/thzeo9hum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qqdo5go7o"/><path class="kbu01dcge"/><path class="thzeo9hum"/></g>`,
		"fallback": "nodo:snow-chains",
	});
}

export default Component;
