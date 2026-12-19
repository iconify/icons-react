import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u6f3nxbaf.css';
import '../../css/a/a_28jrnso.css';
import '../../css/b/bdv4x0bvr.css';
import '../../css/x/xvabgurha.css';
import '../../css/a/a8v0hibdz.css';
import '../../css/f/fv8fg4b2u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="u6f3nxbaf"/><path class="a_28jrnso"/><path class="bdv4x0bvr"/><path class="xvabgurha"/></g><path class="a8v0hibdz"/><path class="fv8fg4b2u"/></g>`,
		"fallback": "fmicon:dna-bulk",
	});
}

export default Component;
