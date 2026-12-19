import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/my9d_to0r.css';
import '../../css/y/y9-l1q6vy.css';
import '../../css/t/t7ap2xf9g.css';
import '../../css/u/uz7-mtbwu.css';
import '../../css/u/utirl53zf.css';
import '../../css/n/ns2z7dmuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="my9d_to0r"/><path class="y9-l1q6vy"/><path class="t7ap2xf9g"/></g><path class="uz7-mtbwu"/><path class="utirl53zf"/><path class="ns2z7dmuy"/></g>`,
		"fallback": "fmicon:shield-search-duotone",
	});
}

export default Component;
