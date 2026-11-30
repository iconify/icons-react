import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t4asqkb3f.css';
import '../../css/c/c2va7ccsb.css';
import '../../css/t/tc1s6db7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t4asqkb3f"/><path class="c2va7ccsb"/><path class="tc1s6db7i"/></g>`,
		"fallback": "kubai-line:form",
	});
}

export default Component;
