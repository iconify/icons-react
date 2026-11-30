import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b-f3dbbpd.css';
import '../../css/x/x8a6reboo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b-f3dbbpd"/><path class="x8a6reboo"/></g>`,
		"fallback": "kubai-line:power",
	});
}

export default Component;
