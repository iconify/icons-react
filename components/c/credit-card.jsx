import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pb-ggwbdw.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/d/d1e0zi2-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pb-ggwbdw"/><path class="whl4dtb6n"/><path class="d1e0zi2-e"/></g>`,
		"fallback": "kubai-line:credit-card",
	});
}

export default Component;
