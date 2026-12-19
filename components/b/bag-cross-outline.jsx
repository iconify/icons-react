import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j525f9b_o.css';
import '../../css/t/t6liu3b2r.css';
import '../../css/n/n6odbjb2e.css';
import '../../css/b/bjqu0zjhh.css';
import '../../css/z/zup5_zxcl.css';
import '../../css/f/fp6g2sn5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j525f9b_o"/><path class="t6liu3b2r"/><path class="n6odbjb2e"/><path class="bjqu0zjhh"/><path class="zup5_zxcl"/><path class="fp6g2sn5l"/></g>`,
		"fallback": "fmicon:bag-cross-outline",
	});
}

export default Component;
