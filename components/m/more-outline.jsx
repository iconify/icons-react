import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l0a5eobfg.css';
import '../../css/x/xqcq8fb8n.css';
import '../../css/a/aby2gllyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l0a5eobfg"/><path class="xqcq8fb8n"/><path class="aby2gllyw"/></g>`,
		"fallback": "fmicon:more-outline",
	});
}

export default Component;
