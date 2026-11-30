import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/ds2o3qbkh.css';
import '../../css/n/n1cx49bvg.css';
import '../../css/g/gy8vinb2d.css';
import '../../css/k/kahxok6_g.css';
import '../../css/o/oqp0sinux.css';
import '../../css/x/xs_osojpw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGK2Ruxb2Z" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ds2o3qbkh"/></mask><mask id="SVG7LPC6dMs" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="n1cx49bvg"/></mask></defs><g mask="url(#SVG7LPC6dMs)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGK2Ruxb2Z)"><path class="gy8vinb2d"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="kahxok6_g"/><path transform="translate(-.664 -.664)scale(1.083)" class="oqp0sinux"/><path transform="translate(-.664 -.664)scale(1.083)" class="xs_osojpw"/></g>`,
		"fallback": "kubai-duotone:alarm-clock",
	});
}

export default Component;
