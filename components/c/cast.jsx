import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jgz1fmbcw.css';
import '../../css/b/bwbct1r9b.css';
import '../../css/n/nbdu8n77z.css';
import '../../css/g/ggypsbbiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jgz1fmbcw"/><path class="bwbct1r9b"/><path class="nbdu8n77z"/><path class="ggypsbbiv"/></g>`,
		"fallback": "kubai-line:cast",
	});
}

export default Component;
