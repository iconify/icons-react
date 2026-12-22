import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s8arspbdp.css';
import '../../css/m/m195kybyr.css';
import '../../css/e/ec9xtvc7x.css';
import '../../css/q/quzbcbbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="s8arspbdp"/><path class="m195kybyr"/><path class="ec9xtvc7x"/><path class="quzbcbbgq"/></g>`,
		"fallback": "matita:pen-tool",
	});
}

export default Component;
