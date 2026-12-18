import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j_tgoebqi.css';
import '../../css/b/bwbct1r9b.css';
import '../../css/e/e56udwbth.css';
import '../../css/q/qntmovbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j_tgoebqi"/><path class="bwbct1r9b"/><path class="e56udwbth"/><path class="qntmovbpi"/></g>`,
		"fallback": "kubai-line:cast",
	});
}

export default Component;
