import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/epmlfzplb.css';
import '../../css/f/fypfpqcdb.css';
import '../../css/y/y6uc2lbts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="epmlfzplb"/><path class="fypfpqcdb"/><path class="y6uc2lbts"/></g>`,
		"fallback": "lucide-extended:car-plug-duotone",
	});
}

export default Component;
