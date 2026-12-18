import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bnurv_b2n.css';
import '../../css/q/qmb3s7jkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bnurv_b2n"/><line x1="12" x2="12" y1="13" y2="7"/><path class="qmb3s7jkz"/></g>`,
		"fallback": "nodo:screen-share-pause",
	});
}

export default Component;
