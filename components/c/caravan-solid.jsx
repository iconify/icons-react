import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/jlg6v5d4n.css';
import '../../css/e/ekh6xeb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="jlg6v5d4n"/><path class="ekh6xeb3g wm-a"/></g>`,
		"fallback": "withicons:caravan-solid",
	});
}

export default Component;
