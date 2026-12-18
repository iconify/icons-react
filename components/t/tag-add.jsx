import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/x/xraunw90m.css';
import '../../css/p/pqck5sb6w.css';
import '../../css/a/awg9p1b9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="xraunw90m"/><path class="pqck5sb6w"/><path class="awg9p1b9n"/></g>`,
		"fallback": "biskit:tag-add",
	});
}

export default Component;
