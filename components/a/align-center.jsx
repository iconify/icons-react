import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/n/nni2hbnkt.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/o/or7zxvx2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="nni2hbnkt"/><path class="n9h5_9byn"/><path class="or7zxvx2k"/></g>`,
		"fallback": "kubai-line:align-center",
	});
}

export default Component;
