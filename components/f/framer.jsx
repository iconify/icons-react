import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fit4adcot.css';
import '../../css/a/ae7bngwuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fit4adcot"/><path class="ae7bngwuc"/></g>`,
		"fallback": "fmicon:framer",
	});
}

export default Component;
