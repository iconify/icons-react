import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bvdwyuzzv.css';
import '../../css/p/plgjlfs3i.css';
import '../../css/q/q6icq1b5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bvdwyuzzv"/><path class="plgjlfs3i"/><path class="q6icq1b5r"/></g>`,
		"fallback": "kubai-line:cup-soda",
	});
}

export default Component;
