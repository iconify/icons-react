import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ls5ei8bmg.css';
import '../../css/r/rlnag3hmo.css';
import '../../css/a/abk596hcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ls5ei8bmg"/><path class="rlnag3hmo"/><path class="abk596hcn"/></g>`,
		"fallback": "kubai-line:garage",
	});
}

export default Component;
