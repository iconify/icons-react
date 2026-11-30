import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/ha152abug.css';
import '../../css/p/ps4wdvips.css';
import '../../css/a/aubvfdc2j.css';
import '../../css/u/uvuawc9ke.css';
import '../../css/m/mdu-i8bzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ha152abug"/><path class="ps4wdvips"/><path class="aubvfdc2j"/><path class="uvuawc9ke"/><path class="mdu-i8bzt"/><path class="ha152abug"/></g>`,
		"fallback": "kineticons:ribbon-duotone",
	});
}

export default Component;
