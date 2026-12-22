import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nxeb2zboe.css';
import '../../css/d/ds_v34bsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nxeb2zboe"/><path class="ds_v34bsw"/></g>`,
		"fallback": "lucide-extended:navigation-duotone",
	});
}

export default Component;
