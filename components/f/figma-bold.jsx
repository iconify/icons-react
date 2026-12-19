import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/akaa9xbeh.css';
import '../../css/l/lvqylbckv.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/f/fovanxb5y.css';
import '../../css/t/tbbq2qbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="akaa9xbeh"/><path class="lvqylbckv"/><path class="vi8b0_bok"/><path class="fovanxb5y"/><path class="tbbq2qbjc"/></g>`,
		"fallback": "fmicon:figma-bold",
	});
}

export default Component;
