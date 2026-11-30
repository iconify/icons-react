import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p9d_7l7wd.css';
import '../../css/c/csf4wwbbg.css';
import '../../css/n/nmm2ggb4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p9d_7l7wd"/><path class="csf4wwbbg"/><path class="nmm2ggb4y"/></g>`,
		"fallback": "kubai-line:flask-round",
	});
}

export default Component;
