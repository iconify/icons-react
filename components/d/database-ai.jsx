import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j1u9eup1x.css';
import '../../css/o/o5uij2bmo.css';
import '../../css/d/dfpfmqy9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j1u9eup1x"/><path class="o5uij2bmo"/><path class="dfpfmqy9w"/></g>`,
		"fallback": "tabler:database-ai",
	});
}

export default Component;
