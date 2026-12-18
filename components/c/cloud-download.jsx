import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/l/l7q_e9bec.css';
import '../../css/r/r_nlw7bit.css';
import '../../css/e/egxa-r3nc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGkdzamaUe" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="l7q_e9bec"/></mask></defs><g mask="url(#SVGkdzamaUe)"><path class="r_nlw7bit"/></g><path class="egxa-r3nc"/></g>`,
		"fallback": "kubai-line:cloud-download",
	});
}

export default Component;
