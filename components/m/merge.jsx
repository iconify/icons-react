import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aw0qaobtf.css';
import '../../css/y/y1xe-x5pr.css';
import '../../css/u/u5uca62hr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aw0qaobtf"/><path class="y1xe-x5pr"/><path class="u5uca62hr"/></g>`,
		"fallback": "kubai-line:merge",
	});
}

export default Component;
