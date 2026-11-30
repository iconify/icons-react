import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ripibxvyc.css';
import '../../css/b/box8bhbio.css';
import '../../css/t/tb07h4yfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ripibxvyc"/><path class="box8bhbio"/><path class="tb07h4yfg"/></g>`,
		"fallback": "kubai-line:clipboard-copy",
	});
}

export default Component;
