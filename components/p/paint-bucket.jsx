import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/beu2sd1ti.css';
import '../../css/y/ywn003bxn.css';
import '../../css/v/v9d5l7bxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="beu2sd1ti"/><path class="ywn003bxn"/><path class="v9d5l7bxx"/></g>`,
		"fallback": "kubai-line:paint-bucket",
	});
}

export default Component;
