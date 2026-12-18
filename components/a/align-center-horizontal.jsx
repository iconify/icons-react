import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdk9_oksp.css';
import '../../css/p/p27wa9w-q.css';
import '../../css/p/pyt847bfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xdk9_oksp"/><path class="p27wa9w-q"/><path class="pyt847bfx"/></g>`,
		"fallback": "kubai-line:align-center-horizontal",
	});
}

export default Component;
