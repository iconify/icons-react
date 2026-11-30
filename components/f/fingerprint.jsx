import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ajzvw8q5s.css';
import '../../css/a/acd0w8bso.css';
import '../../css/s/sdlmug5mp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ajzvw8q5s"/><path class="acd0w8bso"/><path class="sdlmug5mp"/></g>`,
		"fallback": "kubai-line:fingerprint",
	});
}

export default Component;
