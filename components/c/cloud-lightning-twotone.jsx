import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sy8xbsbbf.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';
import '../../css/g/gs87mg-3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sy8xbsbbf"/><path class="kiun1kz0k"/><path class="q-4956bdg"/><path class="gs87mg-3n"/></g>`,
		"fallback": "fmicon:cloud-lightning-twotone",
	});
}

export default Component;
