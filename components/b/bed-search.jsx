import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5e8xu3yp.css';
import '../../css/k/k78ywd-qs.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="3" y1="5.5" y2="19.5"/><path class="e5e8xu3yp"/><circle class="k78ywd-qs"/><path class="mieitetne"/></g>`,
		"fallback": "nodo:bed-search",
	});
}

export default Component;
