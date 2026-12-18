import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/y/yz4gf_bzm.css';
import '../../css/t/t4h5crlxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="yz4gf_bzm"/><path class="t4h5crlxs"/></g>`,
		"fallback": "kubai-line:arrows-to-axis-horizontal",
	});
}

export default Component;
