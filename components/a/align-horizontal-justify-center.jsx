import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/b/bvd1wg0nb.css';
import '../../css/x/xboyhpbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lxqdbpbzn"/><path class="bvd1wg0nb"/><path class="xboyhpbsz"/></g>`,
		"fallback": "kubai-line:align-horizontal-justify-center",
	});
}

export default Component;
