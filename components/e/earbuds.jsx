import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/umaskyb3n.css';
import '../../css/e/evxlt5b3y.css';
import '../../css/v/vzb_o2_mk.css';
import '../../css/i/igv8023pc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="umaskyb3n"/><path class="evxlt5b3y"/><path class="vzb_o2_mk"/><path class="igv8023pc"/></g>`,
		"fallback": "kubai-line:earbuds",
	});
}

export default Component;
