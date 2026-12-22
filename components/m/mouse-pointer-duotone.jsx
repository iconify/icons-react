import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mc-7ysbvl.css';
import '../../css/v/vu_c35_pv.css';
import '../../css/d/dxvkw6bxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mc-7ysbvl"/><path class="vu_c35_pv"/><path class="dxvkw6bxv"/></g>`,
		"fallback": "lucide-extended:mouse-pointer-duotone",
	});
}

export default Component;
