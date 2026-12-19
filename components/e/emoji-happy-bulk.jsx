import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/z/z9l4subxr.css';
import '../../css/s/s602fgb-s.css';
import '../../css/l/lpidw-bur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="z9l4subxr"/><path class="s602fgb-s"/><path class="lpidw-bur"/></g>`,
		"fallback": "fmicon:emoji-happy-bulk",
	});
}

export default Component;
