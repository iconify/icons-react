import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hrk15vdcf.css';
import '../../css/m/m-9n48xen.css';
import '../../css/k/kw-7gybgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hrk15vdcf"/><path class="m-9n48xen"/><path class="kw-7gybgs"/></g>`,
		"fallback": "kubai-line:link-2",
	});
}

export default Component;
