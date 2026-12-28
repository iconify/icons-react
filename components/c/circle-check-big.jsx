import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qxjlaobre.css';
import '../../css/u/uh-gvbc_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qxjlaobre"/><path class="uh-gvbc_f"/></g>`,
		"fallback": "vadivam:circle-check-big",
	});
}

export default Component;
