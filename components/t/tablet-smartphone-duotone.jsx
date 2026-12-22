import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zurffob_y.css';
import '../../css/i/inw4cjbbm.css';
import '../../css/d/da_zv7gol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zurffob_y"/><path class="inw4cjbbm"/><path class="da_zv7gol"/></g>`,
		"fallback": "lucide-extended:tablet-smartphone-duotone",
	});
}

export default Component;
