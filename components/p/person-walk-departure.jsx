import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k1c_accbh.css';
import '../../css/e/ejq80t7ib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k1c_accbh"/><path class="ejq80t7ib"/></g>`,
		"fallback": "tabler:person-walk-departure",
	});
}

export default Component;
