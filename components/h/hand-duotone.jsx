import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cafhnd8me.css';
import '../../css/j/jpw_5-bjn.css';
import '../../css/q/q9hcwz96w.css';
import '../../css/n/nj0b2s3uw.css';
import '../../css/o/oe17a_jel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cafhnd8me"/><path class="jpw_5-bjn"/><path class="q9hcwz96w"/><path class="nj0b2s3uw"/><path class="oe17a_jel"/></g>`,
		"fallback": "kineticons:hand-duotone",
	});
}

export default Component;
