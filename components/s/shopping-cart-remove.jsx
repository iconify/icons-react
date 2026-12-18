import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/icx7urmqi.css';
import '../../css/l/lwwuplbao.css';
import '../../css/x/x1x329c4v.css';
import '../../css/o/o2t91_dtt.css';
import '../../css/e/e3-5cdcdn.css';
import '../../css/q/qjj1ituhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="icx7urmqi"/><path class="lwwuplbao"/><path class="x1x329c4v"/><path class="o2t91_dtt"/><path class="e3-5cdcdn"/><path class="qjj1ituhe"/></g>`,
		"fallback": "biskit:shopping-cart-remove",
	});
}

export default Component;
