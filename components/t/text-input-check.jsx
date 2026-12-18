import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcv7hfbbv.css';
import '../../css/p/p9ezu1bgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qcv7hfbbv"/><line x1="8.5" x2="8.5" y1="5" y2="19"/><path class="p9ezu1bgz"/></g>`,
		"fallback": "nodo:text-input-check",
	});
}

export default Component;
