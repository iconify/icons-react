import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ioilykj6p.css';
import '../../css/r/roykyntwd.css';
import '../../css/g/ggcfx_i8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ioilykj6p"/><path class="roykyntwd"/><path class="ggcfx_i8m"/></g>`,
		"fallback": "lucide-extended:user-clock-duotone",
	});
}

export default Component;
