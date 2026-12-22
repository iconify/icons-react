import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xo8xzkbvv.css';
import '../../css/y/y0c5uj3dq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xo8xzkbvv"/><rect class="y0c5uj3dq"/></g>`,
		"fallback": "struq:printer",
	});
}

export default Component;
