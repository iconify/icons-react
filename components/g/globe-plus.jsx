import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bxydvmbwg.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/i/ias1u2bbq.css';
import '../../css/o/oyjqk5bct.css';
import '../../css/w/wmkfppbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bxydvmbwg"/><path class="p8wmj2bct"/><path class="ias1u2bbq"/><path class="oyjqk5bct"/><path class="wmkfppbjl"/></g>`,
		"fallback": "kineticons:globe-plus",
	});
}

export default Component;
