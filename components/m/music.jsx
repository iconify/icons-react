import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/eua9phbkq.css';
import '../../css/b/byn60bjwg.css';
import '../../css/w/wg_yqib6s.css';
import '../../css/i/imk5z42qd.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGLeSAZbvB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="eua9phbkq"/></mask><mask id="SVGoiVcXdCE" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="byn60bjwg"/></mask></defs><g mask="url(#SVGoiVcXdCE)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGLeSAZbvB)"><path class="wg_yqib6s"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="imk5z42qd"/></g>`,
		"fallback": "kubai-duotone:music",
	});
}

export default Component;
