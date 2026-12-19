import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zl7jouefa.css';
import '../../css/b/b8vvjfwii.css';
import '../../css/h/hgwaxq_ed.css';
import '../../css/p/pw-047bxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zl7jouefa"/><path class="b8vvjfwii"/><path class="hgwaxq_ed"/><path class="pw-047bxz"/></g>`,
		"fallback": "fmicon:archive-money-bold",
	});
}

export default Component;
