import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/p/p-n29vbdi.css';
import '../../css/w/wm01vlbys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hw_sn9wmj"/><path class="p-n29vbdi"/><path class="wm01vlbys"/></g>`,
		"fallback": "kubai-line:separator-horizontal",
	});
}

export default Component;
