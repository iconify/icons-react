import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hrcmv5rqj.css';
import '../../css/f/f75_p3lgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hrcmv5rqj"/><path class="f75_p3lgo"/></g>`,
		"fallback": "tabler:circuit-thermistor",
	});
}

export default Component;
