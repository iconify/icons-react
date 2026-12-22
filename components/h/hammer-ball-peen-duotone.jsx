import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n4l3pacth.css';
import '../../css/j/joxaf2b7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n4l3pacth"/><path class="joxaf2b7o"/></g>`,
		"fallback": "lucide-extended:hammer-ball-peen-duotone",
	});
}

export default Component;
