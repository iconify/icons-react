import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/ghguxv0gf.css';
import '../../css/d/d6mxocbsn.css';
import '../../css/s/shv7t_k_r.css';
import '../../css/e/e4-3avb0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ghguxv0gf"/><path class="d6mxocbsn"/><path class="shv7t_k_r"/><path class="e4-3avb0g"/></g>`,
		"fallback": "kubai-line:blood-pressure",
	});
}

export default Component;
