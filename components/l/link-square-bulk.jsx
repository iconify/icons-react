import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/b/bjivvzbhc.css';
import '../../css/i/iq4pe_bcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="bjivvzbhc"/><path class="iq4pe_bcf"/></g>`,
		"fallback": "fmicon:link-square-bulk",
	});
}

export default Component;
