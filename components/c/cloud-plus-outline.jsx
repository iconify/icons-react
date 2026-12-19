import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iz_hexbfk.css';
import '../../css/w/w3_l5b5dt.css';
import '../../css/j/jwbzipj2t.css';
import '../../css/t/t7bineb9g.css';
import '../../css/b/bleffzzvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="iz_hexbfk"/><path class="w3_l5b5dt"/><path class="jwbzipj2t"/><path class="t7bineb9g"/><path class="bleffzzvn"/></g>`,
		"fallback": "fmicon:cloud-plus-outline",
	});
}

export default Component;
