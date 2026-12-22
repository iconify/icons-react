import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/umulinb2w.css';
import '../../css/j/jc8iqobob.css';
import '../../css/r/rzpnt-lac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="umulinb2w"/><path class="jc8iqobob"/><path class="rzpnt-lac"/></g>`,
		"fallback": "matita:move-left",
	});
}

export default Component;
