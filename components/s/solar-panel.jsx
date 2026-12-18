import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ir_z3xbfu.css';
import '../../css/j/jmij-cb6i.css';
import '../../css/i/iwmm9nb0b.css';
import '../../css/h/h4_5m-q6d.css';
import '../../css/e/e9g8fgbfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ir_z3xbfu"/><path class="jmij-cb6i"/><path class="iwmm9nb0b"/><path class="h4_5m-q6d"/><path class="e9g8fgbfl"/></g>`,
		"fallback": "kubai-line:solar-panel",
	});
}

export default Component;
