import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lwzw3cclb.css';
import '../../css/t/tpl1vgssy.css';
import '../../css/t/t42w3tr0p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lwzw3cclb"/><path class="tpl1vgssy"/><path class="t42w3tr0p"/></g>`,
		"fallback": "kubai-line:save-all",
	});
}

export default Component;
