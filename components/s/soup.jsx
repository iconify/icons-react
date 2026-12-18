import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o0fc0ccjf.css';
import '../../css/e/em21jzbsh.css';
import '../../css/s/svnzy9b5i.css';
import '../../css/n/ny-42nbnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o0fc0ccjf"/><path class="em21jzbsh"/><path class="svnzy9b5i"/><path class="ny-42nbnx"/></g>`,
		"fallback": "kubai-line:soup",
	});
}

export default Component;
