import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jzu7tmamo.css';
import '../../css/y/yw68jlb2x.css';
import '../../css/y/ycghq353l.css';
import '../../css/c/cinz4-17w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jzu7tmamo"/><path class="yw68jlb2x"/><path class="ycghq353l"/><path class="cinz4-17w"/></g>`,
		"fallback": "kubai-line:pills",
	});
}

export default Component;
