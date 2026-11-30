import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/be8f3lbmm.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/a/apbxdlz0y.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="be8f3lbmm"/><path class="yisdr-bxs"/><path class="apbxdlz0y"/><path class="wy_67ibjc"/></g>`,
		"fallback": "kubai-line:database-check",
	});
}

export default Component;
