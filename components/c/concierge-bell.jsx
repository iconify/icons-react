import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/cj3pjcbfd.css';
import '../../css/k/k7k2qdomx.css';
import '../../css/q/qniw1veli.css';
import '../../css/v/vf1yl9brf.css';
import '../../css/p/p3uwcmbhn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGWlGwpOgN" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="cj3pjcbfd"/></mask><mask id="SVGgD10T4eM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k7k2qdomx"/></mask></defs><g mask="url(#SVGgD10T4eM)"><g mask="url(#SVGWlGwpOgN)"><path class="qniw1veli"/></g></g><path class="vf1yl9brf"/><path class="p3uwcmbhn"/></g>`,
		"fallback": "kubai-duotone:concierge-bell",
	});
}

export default Component;
