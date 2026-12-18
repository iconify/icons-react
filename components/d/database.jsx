import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml4qd000w.css';
import '../../css/q/qx1wfik7a.css';
import '../../css/d/dh384ibwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ml4qd000w"/><path class="qx1wfik7a"/><path class="dh384ibwi"/></g>`,
		"fallback": "nodo:database",
	});
}

export default Component;
