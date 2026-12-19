import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/l/lnpjmqpbo.css';
import '../../css/m/mi_xf8bmo.css';
import '../../css/c/clup_ybuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="lnpjmqpbo"/><path class="mi_xf8bmo"/><path class="clup_ybuv"/></g>`,
		"fallback": "fmicon:box-time-broken",
	});
}

export default Component;
