import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eq4ewifhq.css';
import '../../css/m/mjpna7nib.css';
import '../../css/r/rhj3guobv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eq4ewifhq"/><path class="mjpna7nib"/><path class="rhj3guobv"/></g>`,
		"fallback": "kubai-line:protractor",
	});
}

export default Component;
