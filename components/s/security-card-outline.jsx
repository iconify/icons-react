import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvcyzq3jt.css';
import '../../css/z/zr7n8qbae.css';
import '../../css/p/p6g8s4b1d.css';
import '../../css/u/usvnf7men.css';
import '../../css/p/p25o1tulj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvcyzq3jt"/><path class="zr7n8qbae"/><path class="p6g8s4b1d"/><path class="usvnf7men"/><path class="p25o1tulj"/></g>`,
		"fallback": "fmicon:security-card-outline",
	});
}

export default Component;
