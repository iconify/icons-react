import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p4wjjh45c.css';
import '../../css/r/rs-5_gnrn.css';
import '../../css/h/hner7cc6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p4wjjh45c"/><path class="rs-5_gnrn"/><path class="hner7cc6a"/></g>`,
		"fallback": "kubai-line:waves",
	});
}

export default Component;
