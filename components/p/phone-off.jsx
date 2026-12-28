import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/scsowbcsj.css';
import '../../css/y/y477-pbbl.css';
import '../../css/i/i5sxopb0b.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGl50d4bIq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="scsowbcsj"/></mask></defs><g mask="url(#SVGl50d4bIq)" transform="translate(-.664 -.664)scale(1.083)"><path class="y477-pbbl"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="i5sxopb0b"/></g>`,
		"fallback": "kubai-duotone:phone-off",
	});
}

export default Component;
