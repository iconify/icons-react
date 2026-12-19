import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/l/lexrxop9u.css';
import '../../css/l/lek5y2ulx.css';
import '../../css/x/xqz351-lc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="lexrxop9u"/><path class="lek5y2ulx"/><path class="xqz351-lc"/></g>`,
		"fallback": "fmicon:maximize-3-outline",
	});
}

export default Component;
