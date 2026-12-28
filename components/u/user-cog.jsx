import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vcdq6y4pa.css';
import '../../css/h/hp3f9b56u.css';
import '../../css/i/ioymjibtb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vcdq6y4pa"/><path class="hp3f9b56u"/><path class="ioymjibtb"/></g>`,
		"fallback": "kubai-line:user-cog",
	});
}

export default Component;
