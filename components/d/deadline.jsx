import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kxy0-7b0m.css';
import '../../css/q/q3qqv6bvv.css';
import '../../css/d/d4cxdznnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kxy0-7b0m"/><path class="q3qqv6bvv"/><line x1="20.5" x2="20.5" y1="3.5" y2="20.5"/><path class="d4cxdznnr"/></g>`,
		"fallback": "nodo:deadline",
	});
}

export default Component;
