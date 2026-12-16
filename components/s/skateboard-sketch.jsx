import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/szqji1bka.css';
import '../../css/c/c_l_cpept.css';
import '../../css/o/o4hcilcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="szqji1bka wm-k"/><path class="c_l_cpept wm-k"/><path class="o4hcilcbq wm-a"/></g>`,
		"fallback": "withicons:skateboard-sketch",
	});
}

export default Component;
