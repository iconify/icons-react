import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/qzlqyfx7u.css';
import '../../css/l/lgldtsbsh.css';
import '../../css/k/kt96w7bqi.css';
import '../../css/v/vxz4luqpa.css';
import '../../css/g/g_kwflxyr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG5V4fC72l" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qzlqyfx7u"/></mask><mask id="SVGrENEMbjT" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><g mask="url(#SVG5V4fC72l)"><path class="lgldtsbsh"/></g></mask></defs><g mask="url(#SVGrENEMbjT)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG5V4fC72l)"><path class="kt96w7bqi"/></g></g><g mask="url(#SVG5V4fC72l)" transform="translate(-.664 -.664)scale(1.083)"><path class="vxz4luqpa"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="g_kwflxyr"/></g>`,
		"fallback": "kubai-duotone:window-frame",
	});
}

export default Component;
