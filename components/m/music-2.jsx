import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/ozeiu1b7o.css';
import '../../css/t/tjhnarz1u.css';
import '../../css/c/c4uvu-u_d.css';
import '../../css/d/ddswf1b_s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGHLygRdCD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ozeiu1b7o"/></mask><mask id="SVGFntGOp3v" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="tjhnarz1u"/></mask></defs><g mask="url(#SVGFntGOp3v)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGHLygRdCD)"><path class="c4uvu-u_d"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="ddswf1b_s"/></g>`,
		"fallback": "kubai-duotone:music-2",
	});
}

export default Component;
