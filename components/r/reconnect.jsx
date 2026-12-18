import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tky_6wczf.css';
import '../../css/q/qmli7dbvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tky_6wczf"/><path class="qmli7dbvz"/></g>`,
		"fallback": "nodo:reconnect",
	});
}

export default Component;
