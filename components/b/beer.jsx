import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/q9mr5obkd.css';
import '../../css/m/m6c_omygw.css';
import '../../css/d/dhuxatb2r.css';
import '../../css/z/zfrfvbcdu.css';
import '../../css/q/q8ym71bsz.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGFWSNxeeP" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q9mr5obkd"/></mask><mask id="SVGmoicvbXs" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m6c_omygw"/></mask></defs><g mask="url(#SVGmoicvbXs)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGFWSNxeeP)"><path class="dhuxatb2r"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="zfrfvbcdu"/><path transform="translate(-.664 -.664)scale(1.083)" class="q8ym71bsz"/></g>`,
		"fallback": "kubai-duotone:beer",
	});
}

export default Component;
