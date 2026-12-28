import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/acva4vb2g.css';
import '../../css/x/xr2q8qdlj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="acva4vb2g"/><path class="xr2q8qdlj"/></g>`,
		"fallback": "vadivam:mail",
	});
}

export default Component;
