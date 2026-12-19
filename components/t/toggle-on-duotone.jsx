import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f6joarbbh.css';
import '../../css/m/mck8s4ycj.css';
import '../../css/d/dk4d63bxl.css';
import '../../css/i/i-w67vk1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f6joarbbh"/><path class="mck8s4ycj"/></g><path class="dk4d63bxl"/><path class="i-w67vk1s"/></g>`,
		"fallback": "fmicon:toggle-on-duotone",
	});
}

export default Component;
