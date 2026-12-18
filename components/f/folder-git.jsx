import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/k/ka7n2pbgf.css';
import '../../css/o/ok9hqccsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="ka7n2pbgf"/><path class="ok9hqccsv"/></g>`,
		"fallback": "kubai-line:folder-git",
	});
}

export default Component;
