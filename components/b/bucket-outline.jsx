import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pham-qb-v.css';
import '../../css/l/l28dm7ble.css';
import '../../css/z/zws306-qe.css';
import '../../css/v/v026g4akn.css';
import '../../css/l/lflh_bb2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pham-qb-v"/><path class="l28dm7ble"/><path class="zws306-qe"/><path class="v026g4akn"/><path class="lflh_bb2f"/></g>`,
		"fallback": "fmicon:bucket-outline",
	});
}

export default Component;
