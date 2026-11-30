import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/r/r-ij_quci.css';
import '../../css/d/dr_sm4o7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="r-ij_quci"/><path class="dr_sm4o7s"/></g>`,
		"fallback": "kubai-line:calendar-1",
	});
}

export default Component;
