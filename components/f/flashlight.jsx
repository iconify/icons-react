import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x6gte_wie.css';
import '../../css/k/kzlk_cb1s.css';
import '../../css/u/u706_kb6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x6gte_wie"/><path class="kzlk_cb1s"/><path class="u706_kb6z"/></g>`,
		"fallback": "kubai-line:flashlight",
	});
}

export default Component;
