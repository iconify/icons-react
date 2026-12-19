import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/l/l8zp1xb9f.css';
import '../../css/d/ds_u9sq7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="l8zp1xb9f"/><path class="ds_u9sq7f"/></g>`,
		"fallback": "fmicon:celsius-cel-bulk",
	});
}

export default Component;
