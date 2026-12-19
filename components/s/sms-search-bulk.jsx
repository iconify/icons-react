import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6ru9_b2b.css';
import '../../css/z/zs550_bqu.css';
import '../../css/a/a_n6vsbda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p6ru9_b2b"/><path clip-rule="evenodd" class="zs550_bqu"/><path class="a_n6vsbda"/></g>`,
		"fallback": "fmicon:sms-search-bulk",
	});
}

export default Component;
