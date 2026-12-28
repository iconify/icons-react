import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/m/m6xkg2b3q.css';
import '../../css/v/vod2l05wh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="m6xkg2b3q"/><path class="vod2l05wh"/></g>`,
		"fallback": "kubai-line:user-square",
	});
}

export default Component;
