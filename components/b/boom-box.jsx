import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqlr2o00p.css';
import '../../css/e/exqgu3b9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aqlr2o00p"/><path class="exqgu3b9w"/></g>`,
		"fallback": "vadivam:boom-box",
	});
}

export default Component;
