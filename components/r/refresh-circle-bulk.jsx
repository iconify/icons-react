import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/g/g52l56l0o.css';
import '../../css/g/g61ny321t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="g52l56l0o"/><path class="g61ny321t"/></g>`,
		"fallback": "fmicon:refresh-circle-bulk",
	});
}

export default Component;
