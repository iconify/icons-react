import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xo0cjabky.css';
import '../../css/h/ho50jlbix.css';
import '../../css/o/o-lwsredm.css';
import '../../css/g/gx_77lbig.css';
import '../../css/l/lg33dsbda.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGvW3cfBqA" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xo0cjabky"/></mask><mask id="SVGBuiRBZSm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ho50jlbix"/></mask></defs><g mask="url(#SVGBuiRBZSm)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGvW3cfBqA)"><path class="o-lwsredm"/></g></g><g mask="url(#SVGBuiRBZSm)" transform="translate(-.664 -.664)scale(1.083)"><path class="gx_77lbig"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="lg33dsbda"/></g>`,
		"fallback": "kubai-duotone:layout-template",
	});
}

export default Component;
