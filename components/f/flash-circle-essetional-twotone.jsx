import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/thbxtiybd.css';
import '../../css/e/e8qunufkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="thbxtiybd"/><path class="e8qunufkg"/></g>`,
		"fallback": "fmicon:flash-circle-essetional-twotone",
	});
}

export default Component;
