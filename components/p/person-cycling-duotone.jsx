import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ywxishbxp.css';
import '../../css/m/mqpozn7tx.css';
import '../../css/x/xopgfnejh.css';
import '../../css/e/e_9kbi40m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ywxishbxp"/><path class="mqpozn7tx"/><path class="xopgfnejh"/><path class="e_9kbi40m"/></g>`,
		"fallback": "lucide-extended:person-cycling-duotone",
	});
}

export default Component;
