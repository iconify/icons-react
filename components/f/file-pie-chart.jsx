import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/p/p6j85-bwr.css';
import '../../css/o/ohqx3u9da.css';
import '../../css/i/irzk-_5-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="p6j85-bwr"/><path class="ohqx3u9da"/><path class="irzk-_5-k"/></g>`,
		"fallback": "kubai-line:file-pie-chart",
	});
}

export default Component;
