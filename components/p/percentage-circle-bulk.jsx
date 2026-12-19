import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/d/dj605db9q.css';
import '../../css/k/k9l7bzt5s.css';
import '../../css/y/y4ulz--ct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="dj605db9q"/><path class="k9l7bzt5s"/><path class="y4ulz--ct"/></g>`,
		"fallback": "fmicon:percentage-circle-bulk",
	});
}

export default Component;
