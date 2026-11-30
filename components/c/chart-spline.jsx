import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/v/vms0hacws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="vms0hacws"/></g>`,
		"fallback": "kubai-line:chart-spline",
	});
}

export default Component;
