import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hc4c1dbcn.css';
import '../../css/b/boc-fqb5a.css';
import '../../css/o/oujvi_bbo.css';
import '../../css/u/uzbb7yy_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hc4c1dbcn"/><path class="hc4c1dbcn"/><path class="boc-fqb5a"/><path class="oujvi_bbo"/><path class="uzbb7yy_e"/></g>`,
		"fallback": "kineticons:citrus-duotone",
	});
}

export default Component;
