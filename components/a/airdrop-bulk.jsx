import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vrlh4gbvj.css';
import '../../css/w/w2ypo-s-g.css';
import '../../css/f/fp7zp4u9l.css';
import '../../css/j/j2yjfnjgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vrlh4gbvj"/><path class="w2ypo-s-g"/><path class="fp7zp4u9l"/><path class="j2yjfnjgd"/></g>`,
		"fallback": "fmicon:airdrop-bulk",
	});
}

export default Component;
