import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/efu41ib1v.css';
import '../../css/b/b_s3_xb0e.css';
import '../../css/i/iticx65-u.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="efu41ib1v"/><path class="b_s3_xb0e"/><path class="iticx65-u"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:lasso-ai",
	});
}

export default Component;
