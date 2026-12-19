import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/ktg7gtbkc.css';
import '../../css/s/sy8xbsbbf.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ktg7gtbkc"/><path class="sy8xbsbbf"/><path class="kiun1kz0k"/><path class="q-4956bdg"/></g>`,
		"fallback": "fmicon:cloud-minus-twotone",
	});
}

export default Component;
