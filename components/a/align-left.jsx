import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/d/d0ho55bko.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/z/zazra-ber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="d0ho55bko"/><path class="zvwj1nbbq"/><path class="zazra-ber"/></g>`,
		"fallback": "kubai-line:align-left",
	});
}

export default Component;
