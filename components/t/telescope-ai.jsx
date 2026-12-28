import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rg2z6bcje.css';
import '../../css/u/unty8ielj.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rg2z6bcje"/><path class="unty8ielj"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:telescope-ai",
	});
}

export default Component;
