import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ik271zb2w.css';
import '../../css/t/t1mx94isc.css';
import '../../css/h/h8v_lrbkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ik271zb2w"/><path class="t1mx94isc"/><path class="h8v_lrbkh"/></g>`,
		"fallback": "kubai-line:filter",
	});
}

export default Component;
