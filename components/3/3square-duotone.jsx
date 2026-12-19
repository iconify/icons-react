import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hji_avhuh.css';
import '../../css/i/i7h1_i5gy.css';
import '../../css/x/xkqulkbud.css';
import '../../css/e/evirydefx.css';
import '../../css/i/ilx1l-b3q.css';
import '../../css/e/epy1h5bdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hji_avhuh"/><path class="i7h1_i5gy"/><path class="xkqulkbud"/></g><path class="evirydefx"/><path class="ilx1l-b3q"/><path class="epy1h5bdv"/></g>`,
		"fallback": "fmicon:3square-duotone",
	});
}

export default Component;
