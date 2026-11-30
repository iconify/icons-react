import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/snkgj1wge.css';
import '../../css/p/p5gw4-bye.css';
import '../../css/i/i_z7ejbts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="snkgj1wge"/><path class="p5gw4-bye"/><path class="i_z7ejbts"/></g>`,
		"fallback": "kubai-line:hard-hat",
	});
}

export default Component;
