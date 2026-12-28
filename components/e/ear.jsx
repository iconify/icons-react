import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqx73rx5f.css';
import '../../css/n/nv0socbib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aqx73rx5f"/><path class="nv0socbib"/></g>`,
		"fallback": "vadivam:ear",
	});
}

export default Component;
