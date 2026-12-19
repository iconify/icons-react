import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vjmn8hbam.css';
import '../../css/j/jp2yslb9y.css';
import '../../css/j/j95mdjblc.css';
import '../../css/q/qs3-_wbya.css';
import '../../css/t/t2f-npbhk.css';
import '../../css/x/xz1362v4m.css';
import '../../css/z/z364gsw3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vjmn8hbam"/><path class="jp2yslb9y"/><path class="j95mdjblc"/><path class="qs3-_wbya"/><path class="t2f-npbhk"/><path class="xz1362v4m"/><path class="z364gsw3r"/></g>`,
		"fallback": "fmicon:money-change-outline",
	});
}

export default Component;
