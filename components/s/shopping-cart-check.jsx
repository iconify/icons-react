import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ltskesbhg.css';
import '../../css/w/ws5br3b9y.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/b/bbd8kbchh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ltskesbhg"/><path class="ws5br3b9y"/><path class="wu65xvbhm"/><path class="bbd8kbchh"/></g>`,
		"fallback": "kubai-line:shopping-cart-check",
	});
}

export default Component;
