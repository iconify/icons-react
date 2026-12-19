import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/m/mwnrlubap.css';
import '../../css/y/ygib7jb0d.css';
import '../../css/w/w8h7cfp3t.css';
import '../../css/v/v89-dlbfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="cuyn6tgcc"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="mwnrlubap"/></g><path class="ygib7jb0d"/><path class="w8h7cfp3t"/><path class="v89-dlbfc"/></g>`,
		"fallback": "fmicon:git-pull-request-bold",
	});
}

export default Component;
