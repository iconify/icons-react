import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/uo675im5b.css';
import '../../css/b/byew5wbfd.css';
import '../../css/r/rl2_6crqe.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGkqJ0ncVz" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="uo675im5b"/></mask></defs><g mask="url(#SVGkqJ0ncVz)" transform="translate(-.664 -.664)scale(1.083)"><path class="byew5wbfd"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="rl2_6crqe"/></g>`,
		"fallback": "kubai-duotone:user",
	});
}

export default Component;
