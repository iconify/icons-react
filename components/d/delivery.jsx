import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jfv2hccwe.css';
import '../../css/m/mc2zb0bvp.css';
import '../../css/w/w0ggf-zis.css';
import '../../css/g/g4p9ygf9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jfv2hccwe"/><g class="mc2zb0bvp"><circle class="w0ggf-zis"/><circle class="g4p9ygf9b"/></g></g>`,
		"fallback": "struq:delivery",
	});
}

export default Component;
