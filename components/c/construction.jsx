import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i3c0h8bmg.css';
import '../../css/w/wvf4-tfgl.css';
import '../../css/q/q8mp2lvou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i3c0h8bmg"/><path class="wvf4-tfgl"/><path class="q8mp2lvou"/></g>`,
		"fallback": "kubai-line:construction",
	});
}

export default Component;
