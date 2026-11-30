import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r073mzshw.css';
import '../../css/b/bnawdgbjm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r073mzshw"/><path class="bnawdgbjm"/></g>`,
		"fallback": "kubai-line:chevrons-right-left",
	});
}

export default Component;
