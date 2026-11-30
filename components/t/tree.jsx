import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xxnq65bxe.css';
import '../../css/a/a6wshnb8m.css';
import '../../css/k/krqht3r0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xxnq65bxe"/><path class="a6wshnb8m"/><path class="krqht3r0g"/></g>`,
		"fallback": "kubai-line:tree",
	});
}

export default Component;
