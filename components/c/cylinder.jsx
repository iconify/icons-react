import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kqepcu0sw.css';
import '../../css/i/iehrcg4tz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kqepcu0sw"/><path class="iehrcg4tz"/></g>`,
		"fallback": "kubai-line:cylinder",
	});
}

export default Component;
