import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcrcm09tn.css';
import '../../css/u/uj1act6zd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kcrcm09tn"/><path class="uj1act6zd"/></g>`,
		"fallback": "fmicon:mask-2-twotone",
	});
}

export default Component;
