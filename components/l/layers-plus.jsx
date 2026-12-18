import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d7dc137mh.css';
import '../../css/k/kht5-bv8j.css';
import '../../css/v/vx95cdixa.css';
import '../../css/y/yr5z-vu-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d7dc137mh"/><path class="kht5-bv8j"/><path class="vx95cdixa"/><path class="yr5z-vu-e"/></g>`,
		"fallback": "kubai-line:layers-plus",
	});
}

export default Component;
