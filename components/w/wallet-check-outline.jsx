import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nez6vr6vi.css';
import '../../css/l/lbugvmbja.css';
import '../../css/z/zd70eebli.css';
import '../../css/w/wpdz8qben.css';
import '../../css/l/l7gfy4baa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nez6vr6vi"/><path class="lbugvmbja"/><path class="zd70eebli"/><path class="wpdz8qben"/><path class="l7gfy4baa"/></g>`,
		"fallback": "fmicon:wallet-check-outline",
	});
}

export default Component;
