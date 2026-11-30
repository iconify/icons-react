import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pw_uv0bri.css';
import '../../css/f/fmma7fifq.css';
import '../../css/q/qvytntb8g.css';
import '../../css/m/m-t_dfbvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pw_uv0bri"/><path class="fmma7fifq"/><path class="qvytntb8g"/><path class="m-t_dfbvg"/><path class="pw_uv0bri"/></g>`,
		"fallback": "kineticons:wine-duotone",
	});
}

export default Component;
