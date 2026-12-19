import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ueg0b3b-b.css';
import '../../css/d/d4g5gqbug.css';
import '../../css/g/g_f9uyg6x.css';
import '../../css/i/i-w67vk1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ueg0b3b-b"/><path class="d4g5gqbug"/></g><path class="g_f9uyg6x"/><path class="i-w67vk1s"/></g>`,
		"fallback": "fmicon:toggle-off-duotone",
	});
}

export default Component;
