import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ludrjnkig.css';
import '../../css/n/n4cr08byd.css';
import '../../css/j/j9ycnz_5z.css';
import '../../css/h/hesrgibuq.css';
import '../../css/e/e6sbi_bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ludrjnkig"/><path class="n4cr08byd"/><path class="j9ycnz_5z"/><path class="hesrgibuq"/><path class="e6sbi_bxf"/></g>`,
		"fallback": "fmicon:keyboard-outline",
	});
}

export default Component;
