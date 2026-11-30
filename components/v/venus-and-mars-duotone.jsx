import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/n/nuugr4b2c.css';
import '../../css/z/z475fobui.css';
import '../../css/p/ptzrygbau.css';
import '../../css/v/v68k3cb_e.css';
import '../../css/x/xjco7dvhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="nuugr4b2c"/><path class="z475fobui"/><path class="ptzrygbau"/><path class="v68k3cb_e"/><path class="xjco7dvhk"/></g>`,
		"fallback": "kineticons:venus-and-mars-duotone",
	});
}

export default Component;
