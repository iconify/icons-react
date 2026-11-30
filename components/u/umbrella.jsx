import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ajnpwibza.css';
import '../../css/e/evz2acbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ajnpwibza"/><path class="evz2acbwk"/></g>`,
		"fallback": "kubai-line:umbrella",
	});
}

export default Component;
