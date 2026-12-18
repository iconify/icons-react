import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y4yub1b5g.css';
import '../../css/l/laq32pzvz.css';
import '../../css/w/wv85b8b2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y4yub1b5g"/><path class="laq32pzvz"/><path class="wv85b8b2p"/></g>`,
		"fallback": "kubai-line:chart-line-up",
	});
}

export default Component;
