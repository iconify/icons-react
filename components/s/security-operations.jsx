import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjhx_yb_c.css';
import '../../css/t/tg-2mab5f.css';
import '../../css/o/oi_dgv26o.css';
import '../../css/a/a92qz2b7n.css';
import '../../css/f/fjs06mb9z.css';
import '../../css/w/wasklubzj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjhx_yb_c"/><path class="tg-2mab5f"/><path class="oi_dgv26o"/><path class="a92qz2b7n"/><path class="fjs06mb9z"/><path class="wasklubzj"/>`,
		"fallback": "gcp:security-operations",
	});
}

export default Component;
