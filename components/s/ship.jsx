import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uc-qki6ik.css';
import '../../css/o/o9-4wkb-q.css';
import '../../css/k/k7y3-zb_t.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uc-qki6ik"/><path class="o9-4wkb-q"/><path class="k7y3-zb_t"/></g>`,
		"fallback": "kubai-duotone:ship",
	});
}

export default Component;
