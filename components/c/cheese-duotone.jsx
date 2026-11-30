import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xmuszsdwz.css';
import '../../css/i/igxlpbbjn.css';
import '../../css/l/lqi6ipb5n.css';
import '../../css/e/eve8l7bol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xmuszsdwz"/><path class="igxlpbbjn"/><path class="xmuszsdwz"/><path class="lqi6ipb5n"/><path class="eve8l7bol"/></g>`,
		"fallback": "kineticons:cheese-duotone",
	});
}

export default Component;
