import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l907pxb2w.css';
import '../../css/o/o34m2rqap.css';
import '../../css/g/g5uaad0ks.css';
import '../../css/e/e55wjbrbq.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l907pxb2w"/><path class="o34m2rqap"/><path class="g5uaad0ks"/><path class="e55wjbrbq"/><path class="cir84wb_f"/></g>`,
		"fallback": "fmicon:camera-slash-outline",
	});
}

export default Component;
