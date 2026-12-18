import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfv9hiq9m.css';
import '../../css/i/im0h5nifq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bfv9hiq9m"/><path class="im0h5nifq"/></g>`,
		"fallback": "nodo:corner-up-left",
	});
}

export default Component;
