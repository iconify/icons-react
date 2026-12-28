import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kbg6cyb9f.css';
import '../../css/x/x4m31xhnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kbg6cyb9f"/><path class="x4m31xhnt"/></g>`,
		"fallback": "vadivam:package-search",
	});
}

export default Component;
