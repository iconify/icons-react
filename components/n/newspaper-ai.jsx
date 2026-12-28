import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qiehektbk.css';
import '../../css/v/vkbadrb6o.css';
import '../../css/d/dew9h5bhs.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qiehektbk"/><path class="vkbadrb6o"/><path class="dew9h5bhs"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:newspaper-ai",
	});
}

export default Component;
