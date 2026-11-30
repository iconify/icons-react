import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fbyxqwerc.css';
import '../../css/c/csf4wwbbg.css';
import '../../css/p/pujewgbfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fbyxqwerc"/><path class="csf4wwbbg"/><path class="pujewgbfk"/></g>`,
		"fallback": "kubai-line:flask",
	});
}

export default Component;
