import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz8t-lb0o.css';
import '../../css/a/a8jdp_b9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="4" y1="3.5" y2="20.5"/><line x1="12" x2="12" y1="3.5" y2="20.5"/><line x1="20" x2="20" y1="3.5" y2="20.5"/><path class="sz8t-lb0o"/><path class="a8jdp_b9w"/></g>`,
		"fallback": "nodo:chart-parallel",
	});
}

export default Component;
