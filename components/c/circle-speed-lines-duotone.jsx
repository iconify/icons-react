import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kf4iqx4xe.css';
import '../../css/x/xe4qs1b6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kf4iqx4xe"/><path class="xe4qs1b6d"/></g>`,
		"fallback": "lucide-extended:circle-speed-lines-duotone",
	});
}

export default Component;
