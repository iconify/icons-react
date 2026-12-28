import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/exb8eqg0q.css';
import '../../css/k/kgutpmbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="exb8eqg0q"/><path class="kgutpmbmu"/></g>`,
		"fallback": "vadivam:elevator",
	});
}

export default Component;
