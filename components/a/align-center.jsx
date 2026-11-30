import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/n/n7o2wnzsv.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/m/m-p6931sl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="n7o2wnzsv"/><path class="zvwj1nbbq"/><path class="m-p6931sl"/></g>`,
		"fallback": "kubai-line:align-center",
	});
}

export default Component;
