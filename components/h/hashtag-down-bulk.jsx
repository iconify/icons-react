import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ow86d7rmj.css';
import '../../css/w/wakkbha5e.css';
import '../../css/i/igb3a5bhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ow86d7rmj"/><path class="wakkbha5e"/><path class="igb3a5bhh"/></g>`,
		"fallback": "fmicon:hashtag-down-bulk",
	});
}

export default Component;
