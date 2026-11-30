import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n54hwtb3h.css';
import '../../css/d/df3jekbck.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n54hwtb3h"/><path class="df3jekbck"/><path class="yr5z-vu-e"/></g>`,
		"fallback": "kubai-line:map-pin-plus",
	});
}

export default Component;
