import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c2dgibcnu.css';
import '../../css/l/ldb7rjgqu.css';
import '../../css/o/ocw_d5b7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c2dgibcnu"/><path class="ldb7rjgqu"/><path class="ocw_d5b7n"/></g>`,
		"fallback": "kubai-line:sun-horizon",
	});
}

export default Component;
