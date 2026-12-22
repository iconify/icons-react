import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uuu0x1t5r.css';
import '../../css/n/n_v0rzbfo.css';
import '../../css/f/f9q-bxzoa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="uuu0x1t5r"/><path class="n_v0rzbfo"/><path class="f9q-bxzoa"/></g>`,
		"fallback": "matita:banana",
	});
}

export default Component;
