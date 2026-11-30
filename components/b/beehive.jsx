import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/aqthubb2v.css';
import '../../css/k/kxdu_rbml.css';
import '../../css/i/iv68q3a0e.css';
import '../../css/d/d9hp4ftkg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGCEBFebCg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="aqthubb2v"/><path class="kxdu_rbml"/></mask></defs><g mask="url(#SVGCEBFebCg)" transform="translate(-.664 -.664)scale(1.083)"><path class="iv68q3a0e"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="d9hp4ftkg"/></g>`,
		"fallback": "kubai-duotone:beehive",
	});
}

export default Component;
