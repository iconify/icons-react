import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wnt6l-b_c.css';
import '../../css/w/wlhpsjbkb.css';
import '../../css/l/lds1rk_0k.css';
import '../../css/x/x2t8dfbpq.css';
import '../../css/i/i2wwz5bit.css';
import '../../css/y/yzkkd4b7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wnt6l-b_c"/><path class="wlhpsjbkb"/><path class="lds1rk_0k"/><path class="x2t8dfbpq"/><path class="i2wwz5bit"/><path class="yzkkd4b7s"/></g>`,
		"fallback": "biskit:money-transfer",
	});
}

export default Component;
