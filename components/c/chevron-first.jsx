import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sf2gu7bcp.css';
import '../../css/z/z7_g0lb3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sf2gu7bcp"/><path class="z7_g0lb3z"/></g>`,
		"fallback": "kubai-line:chevron-first",
	});
}

export default Component;
