import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/k/kncbfebup.css';
import '../../css/v/vj61rtbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="kncbfebup"/><path class="vj61rtbbc"/></g>`,
		"fallback": "kubai-line:align-center-vertical",
	});
}

export default Component;
