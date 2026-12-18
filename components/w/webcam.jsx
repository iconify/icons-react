import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v-yows1vr.css';
import '../../css/h/hi9gj9h2h.css';
import '../../css/q/q3ez-vtfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v-yows1vr"/><path class="hi9gj9h2h"/><path class="q3ez-vtfm"/></g>`,
		"fallback": "kubai-line:webcam",
	});
}

export default Component;
