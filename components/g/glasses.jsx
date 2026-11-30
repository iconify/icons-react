import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lyrz_wb1e.css';
import '../../css/r/rll8lyx3j.css';
import '../../css/w/w2ioqgprf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lyrz_wb1e"/><path class="rll8lyx3j"/><path class="w2ioqgprf"/></g>`,
		"fallback": "kubai-line:glasses",
	});
}

export default Component;
