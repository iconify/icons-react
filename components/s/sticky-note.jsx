import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pt42ppbng.css';
import '../../css/v/v30t40bjn.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/o/oamaorxqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pt42ppbng"/><path class="v30t40bjn"/><path class="vj3k5ibor"/><path class="oamaorxqt"/></g>`,
		"fallback": "kubai-line:sticky-note",
	});
}

export default Component;
