import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/chcyjbxkf.css';
import '../../css/b/bjf-rwbss.css';
import '../../css/b/bbqb_x4-k.css';
import '../../css/u/usg2ox14w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="chcyjbxkf"/><path class="bjf-rwbss"/><path class="bbqb_x4-k"/><path class="usg2ox14w"/></g>`,
		"fallback": "fmicon:microphone-outline",
	});
}

export default Component;
