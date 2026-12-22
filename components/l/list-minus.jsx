import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i20ugzycv.css';
import '../../css/t/tnxh-mbkm.css';
import '../../css/m/mve1njbyp.css';
import '../../css/r/rdijxyssl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i20ugzycv"/><path class="tnxh-mbkm"/><path class="mve1njbyp"/><path class="rdijxyssl"/></g>`,
		"fallback": "matita:list-minus",
	});
}

export default Component;
