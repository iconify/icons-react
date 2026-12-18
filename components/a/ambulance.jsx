import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d2me7qasb.css';
import '../../css/p/pug8hsa2n.css';
import '../../css/e/e7s-4vlpk.css';
import '../../css/n/nt_58eb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d2me7qasb"/><line x1="9" x2="15" y1="17.5" y2="17.5"/><circle class="pug8hsa2n"/><circle class="e7s-4vlpk"/><path class="nt_58eb1w"/><line x1="15" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:ambulance",
	});
}

export default Component;
