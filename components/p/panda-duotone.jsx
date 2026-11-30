import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ludczvbpu.css';
import '../../css/m/mb5ikmpjq.css';
import '../../css/e/eupq0xbar.css';
import '../../css/l/lo_letbtd.css';
import '../../css/r/roz1ltbcx.css';
import '../../css/i/i3q6ff4if.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ludczvbpu"/><path class="mb5ikmpjq"/><path class="eupq0xbar"/><path class="lo_letbtd"/><path class="ludczvbpu"/><path class="roz1ltbcx"/><path class="i3q6ff4if"/></g>`,
		"fallback": "kineticons:panda-duotone",
	});
}

export default Component;
