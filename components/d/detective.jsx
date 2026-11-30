import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/c99o9szwn.css';
import '../../css/f/f8_9yiapx.css';
import '../../css/s/su-5mdofm.css';
import '../../css/g/gv-85jbyq.css';
import '../../css/d/drrswb40d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG9ChdwbiD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="c99o9szwn"/></mask></defs><g mask="url(#SVG9ChdwbiD)"><path class="f8_9yiapx"/></g><g mask="url(#SVG9ChdwbiD)"><path class="su-5mdofm"/></g><path class="gv-85jbyq"/><path class="drrswb40d"/></g>`,
		"fallback": "kubai-duotone:detective",
	});
}

export default Component;
