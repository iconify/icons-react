import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qadtn0fyb.css';
import '../../css/m/m0ilp4_pn.css';
import '../../css/v/vbx0_-tnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qadtn0fyb"/><path class="m0ilp4_pn"/><path class="vbx0_-tnt"/></g>`,
		"fallback": "kubai-line:cpu",
	});
}

export default Component;
