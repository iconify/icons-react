import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zg-5-b3-a.css';
import '../../css/g/gk-w7rbup.css';
import '../../css/r/rgfbzrbzw.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zg-5-b3-a"/><path class="gk-w7rbup"/><path class="rgfbzrbzw"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:message-square-text-ai",
	});
}

export default Component;
