import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rv6-lybbs.css';
import '../../css/p/ptxggobka.css';
import '../../css/p/pf0y8p3hy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rv6-lybbs"/><path class="ptxggobka"/><path class="pf0y8p3hy"/></g>`,
		"fallback": "kubai-line:armchair",
	});
}

export default Component;
