import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z_5iz8tor.css';
import '../../css/n/nyyyfeblm.css';
import '../../css/t/thnm2xk8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z_5iz8tor"/><path class="nyyyfeblm"/></g><path class="thnm2xk8u"/></g>`,
		"fallback": "fmicon:share-2-duotone",
	});
}

export default Component;
