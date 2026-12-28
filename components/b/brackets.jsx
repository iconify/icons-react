import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n2n79be4x.css';
import '../../css/a/a0dqg4bvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n2n79be4x"/><path class="a0dqg4bvl"/></g>`,
		"fallback": "kubai-line:brackets",
	});
}

export default Component;
