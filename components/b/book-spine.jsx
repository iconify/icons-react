import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g9xr_0nhr.css';
import '../../css/z/zwahleboa.css';
import '../../css/t/tfk3fi04j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g9xr_0nhr"/><path class="zwahleboa"/><path class="tfk3fi04j"/></g>`,
		"fallback": "kubai-line:book-spine",
	});
}

export default Component;
