import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d1pi54xgy.css';
import '../../css/x/xgjni9awp.css';
import '../../css/p/p518hbbmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d1pi54xgy"/><path class="xgjni9awp"/><path class="p518hbbmt"/></g>`,
		"fallback": "kubai-line:save",
	});
}

export default Component;
