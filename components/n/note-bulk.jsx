import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/ws8h60xhx.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/t/tt0533l3o.css';
import '../../css/o/olkexrbtz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ws8h60xhx"/><path class="ry34b0v8g"/><path class="tt0533l3o"/><path class="olkexrbtz"/></g>`,
		"fallback": "fmicon:note-bulk",
	});
}

export default Component;
