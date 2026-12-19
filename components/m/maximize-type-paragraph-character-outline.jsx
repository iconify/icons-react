import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/b/b359o7bzf.css';
import '../../css/l/lek5y2ulx.css';
import '../../css/x/xqz351-lc.css';
import '../../css/y/yfvx4x1lw.css';
import '../../css/p/pbpgtlb7c.css';
import '../../css/k/kkl46dbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="b359o7bzf"/><path class="lek5y2ulx"/><path class="xqz351-lc"/><path class="yfvx4x1lw"/><path class="pbpgtlb7c"/><path class="kkl46dbwc"/></g>`,
		"fallback": "fmicon:maximize-type-paragraph-character-outline",
	});
}

export default Component;
