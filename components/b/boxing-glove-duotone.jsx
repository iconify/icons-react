import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hdc19w1qe.css';
import '../../css/s/si48fvbvt.css';
import '../../css/p/p8-to-b6p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hdc19w1qe"/><path class="si48fvbvt"/><path class="p8-to-b6p"/></g>`,
		"fallback": "lucide-extended:boxing-glove-duotone",
	});
}

export default Component;
