import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/i/i599prtsa.css';
import '../../css/j/jzu1kwihd.css';
import '../../css/c/cbs53mk_c.css';
import '../../css/q/qqcmteb0r.css';
import '../../css/w/w3q07jjax.css';
import '../../css/p/p2nwrrdsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="i599prtsa"/><path class="jzu1kwihd"/><path class="cbs53mk_c"/><path class="qqcmteb0r"/><path class="w3q07jjax"/><path class="p2nwrrdsg"/></g>`,
		"fallback": "fmicon:cake-outline",
	});
}

export default Component;
