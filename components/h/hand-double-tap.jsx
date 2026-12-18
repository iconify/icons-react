import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6g1jgnze.css';
import '../../css/a/apnvmhb9r.css';
import '../../css/q/qvz7n8bce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6g1jgnze"/><line x1="11" x2="11" y1="14.5" y2="16.75"/><path class="apnvmhb9r"/><path class="qvz7n8bce"/></g>`,
		"fallback": "nodo:hand-double-tap",
	});
}

export default Component;
