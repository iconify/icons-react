import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x37up6btg.css';
import '../../css/r/rc-yc5bko.css';
import '../../css/h/hpiezybei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="x37up6btg"/><path class="rc-yc5bko"/><path class="hpiezybei"/></g>`,
		"fallback": "kubai-line:ping-pong",
	});
}

export default Component;
