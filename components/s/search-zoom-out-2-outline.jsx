import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xgmvxl2bo.css';
import '../../css/p/ps-6egowf.css';
import '../../css/p/pu_mqvbnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xgmvxl2bo"/><path class="ps-6egowf"/><path class="pu_mqvbnu"/></g>`,
		"fallback": "fmicon:search-zoom-out-2-outline",
	});
}

export default Component;
