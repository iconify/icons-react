import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tgmx_0bjm.css';
import '../../css/t/tkrdq-y6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tgmx_0bjm"/><path class="tkrdq-y6u"/></g>`,
		"fallback": "kubai-line:settings-hexagon",
	});
}

export default Component;
