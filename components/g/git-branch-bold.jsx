import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/g/gclu2-bdk.css';
import '../../css/y/ygib7jb0d.css';
import '../../css/t/t213ldbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="cuyn6tgcc"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="gclu2-bdk"/></g><path class="ygib7jb0d"/><path class="t213ldbam"/></g>`,
		"fallback": "fmicon:git-branch-bold",
	});
}

export default Component;
