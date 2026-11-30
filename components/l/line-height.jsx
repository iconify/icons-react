import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x7osj5brc.css';
import '../../css/d/d8ny1wbfx.css';
import '../../css/a/a8cfzgbmq.css';
import '../../css/h/huvkfabzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x7osj5brc"/><path class="d8ny1wbfx"/><path class="a8cfzgbmq"/><path class="huvkfabzu"/></g>`,
		"fallback": "kubai-line:line-height",
	});
}

export default Component;
