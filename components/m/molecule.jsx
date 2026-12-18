import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q56leab8o.css';
import '../../css/r/rv-cx-bzk.css';
import '../../css/v/vhxbalbzb.css';
import '../../css/m/my3cuwbdy.css';
import '../../css/x/x45xwktsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q56leab8o"/><path class="rv-cx-bzk"/><path class="vhxbalbzb"/><path class="my3cuwbdy"/><path class="x45xwktsb"/></g>`,
		"fallback": "kubai-line:molecule",
	});
}

export default Component;
