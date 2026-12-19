import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d8txuysdt.css';
import '../../css/b/bk8vu1bxb.css';
import '../../css/u/u6jvk7b7q.css';
import '../../css/p/pkbqtab1j.css';
import '../../css/y/ycakv6y-e.css';
import '../../css/d/dbdbjt9_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d8txuysdt"/><path class="bk8vu1bxb"/><path class="u6jvk7b7q"/><path class="pkbqtab1j"/><path class="ycakv6y-e"/><path class="dbdbjt9_m"/></g>`,
		"fallback": "fmicon:smallcaps-outline",
	});
}

export default Component;
