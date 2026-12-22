import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bl2b_eoul.css';
import '../../css/k/kie75bffb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bl2b_eoul"/><path class="kie75bffb"/></g>`,
		"fallback": "lucide-extended:monitor-smartphone-duotone",
	});
}

export default Component;
