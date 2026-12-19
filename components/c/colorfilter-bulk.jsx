import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bu3-wkzac.css';
import '../../css/p/pb_gkvb_t.css';
import '../../css/u/uu3rn7z2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bu3-wkzac"/><path class="pb_gkvb_t"/><path class="uu3rn7z2x"/></g>`,
		"fallback": "fmicon:colorfilter-bulk",
	});
}

export default Component;
