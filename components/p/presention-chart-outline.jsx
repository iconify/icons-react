import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/baohtv_ae.css';
import '../../css/l/lxyc36bvn.css';
import '../../css/b/b7unwp1yy.css';
import '../../css/u/u8d9v2jvc.css';
import '../../css/v/v5e2nnb_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="baohtv_ae"/><path class="lxyc36bvn"/><path class="b7unwp1yy"/><path class="u8d9v2jvc"/><path class="v5e2nnb_z"/></g>`,
		"fallback": "fmicon:presention-chart-outline",
	});
}

export default Component;
