import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tnf3do1dq.css';
import '../../css/s/sxhs2wkgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tnf3do1dq"/><path class="sxhs2wkgx"/></g>`,
		"fallback": "kubai-line:hammer",
	});
}

export default Component;
