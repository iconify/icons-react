import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/o5k3w4wol.css';
import '../../css/v/vlavnsy7e.css';
import '../../css/c/cp13ai63y.css';
import '../../css/o/ov7df7wwn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGt5WCZcDF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="o5k3w4wol"/></mask></defs><g mask="url(#SVGt5WCZcDF)" transform="translate(-.664 -.664)scale(1.083)"><path class="vlavnsy7e"/></g><g mask="url(#SVGt5WCZcDF)" transform="translate(-.664 -.664)scale(1.083)"><path class="cp13ai63y"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="ov7df7wwn"/></g>`,
		"fallback": "kubai-duotone:chart-bar-horizontal",
	});
}

export default Component;
