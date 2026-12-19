import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fzn7rot1v.css';
import '../../css/x/xih_1zupq.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/q/qtl-jr29n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fzn7rot1v"/><path class="xih_1zupq"/><path class="chm_0_mrt"/><path class="qtl-jr29n"/></g>`,
		"fallback": "fmicon:grid-6-bulk",
	});
}

export default Component;
