import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/r/r9cjmwpnb.css';
import '../../css/u/ups0i1x3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="r9cjmwpnb"/><path class="ups0i1x3p"/></g>`,
		"fallback": "kubai-line:steering-wheel",
	});
}

export default Component;
