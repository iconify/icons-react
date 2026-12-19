import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pd7jj_eim.css';
import '../../css/x/xjguopb4a.css';
import '../../css/n/ng179eb-b.css';
import '../../css/t/t-olekbbn.css';
import '../../css/r/r_ed7vb6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pd7jj_eim"/><path class="xjguopb4a"/><path class="ng179eb-b"/><path class="t-olekbbn"/><path class="r_ed7vb6a"/></g>`,
		"fallback": "fmicon:hashtag-bold",
	});
}

export default Component;
