import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/n/n0_77ibvi.css';
import '../../css/j/jker9mb5i.css';
import '../../css/n/ni4usjbfj.css';
import '../../css/n/n0e3-qb4r.css';
import '../../css/l/lkwhakwkk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGCm3GvbBx" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="n0_77ibvi"/></mask><mask id="SVGXn4I4cAe" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jker9mb5i"/></mask></defs><g mask="url(#SVGXn4I4cAe)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGCm3GvbBx)"><path class="ni4usjbfj"/></g></g><g mask="url(#SVGXn4I4cAe)" transform="translate(-.664 -.664)scale(1.083)"><path class="n0e3-qb4r"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="lkwhakwkk"/></g>`,
		"fallback": "kubai-duotone:armchair",
	});
}

export default Component;
