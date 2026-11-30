import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cpu4rf8nn.css';
import '../../css/k/k7m9xgq5r.css';
import '../../css/u/u7hmtxbzx.css';
import '../../css/o/oqdxdpjwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cpu4rf8nn"/><path class="k7m9xgq5r"/><path class="u7hmtxbzx"/><path class="oqdxdpjwb"/></g>`,
		"fallback": "kineticons:move-up-right-duotone",
	});
}

export default Component;
