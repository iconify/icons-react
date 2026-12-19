import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uof961nso.css';
import '../../css/f/fuiwr3bbs.css';
import '../../css/p/pw-hr4bza.css';
import '../../css/r/rz-6417kc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uof961nso"/><path class="fuiwr3bbs"/><path class="pw-hr4bza"/><path class="rz-6417kc"/></g>`,
		"fallback": "fmicon:illustrator-bulk",
	});
}

export default Component;
