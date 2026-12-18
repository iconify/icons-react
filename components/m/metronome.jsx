import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/axmhn_0xx.css';
import '../../css/i/ihodi6byh.css';
import '../../css/r/rfuiq0bgv.css';
import '../../css/e/els86gbao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="axmhn_0xx"/><path class="ihodi6byh"/><path class="rfuiq0bgv"/><path class="els86gbao"/></g>`,
		"fallback": "kubai-line:metronome",
	});
}

export default Component;
