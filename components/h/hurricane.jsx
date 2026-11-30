import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u-n82pbvm.css';
import '../../css/a/a43iqco4w.css';
import '../../css/s/sxwjp0bal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u-n82pbvm"/><path class="a43iqco4w"/><path class="sxwjp0bal"/></g>`,
		"fallback": "kubai-line:hurricane",
	});
}

export default Component;
