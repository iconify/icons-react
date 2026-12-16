import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aek73dgnk.css';
import '../../css/y/y7m2kyl1p.css';
import '../../css/e/eq7cce84m.css';
import '../../css/r/r0hhd5y6j.css';
import '../../css/p/pb56ldmto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="aek73dgnk wm-shadow"/><path class="wm-shadow y7m2kyl1p"/><path class="eq7cce84m"/><path class="r0hhd5y6j"/><path class="pb56ldmto"/></g>`,
		"fallback": "withicons-brutal:chart-bubble",
	});
}

export default Component;
