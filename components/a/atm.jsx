import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a_88yzbam.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/n/n_3yj7vrs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a_88yzbam"/><path class="sk3h7-bhr"/><path class="n_3yj7vrs"/></g>`,
		"fallback": "kubai-line:atm",
	});
}

export default Component;
