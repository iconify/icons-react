import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jrx2_4b2i.css';
import '../../css/d/dbw84h7td.css';
import '../../css/e/eopq_ob-b.css';
import '../../css/x/x2exxgw8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jrx2_4b2i"/><path class="dbw84h7td"/><path class="eopq_ob-b"/><path class="x2exxgw8w"/></g>`,
		"fallback": "fmicon:brush-4-bulk",
	});
}

export default Component;
