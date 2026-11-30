import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/m/m1hjpnbmu.css';
import '../../css/h/hg3g36d6p.css';
import '../../css/f/frgl2of1h.css';
import '../../css/f/fi9a_0ciw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="m1hjpnbmu"/><path class="hg3g36d6p"/><path class="frgl2of1h"/><path class="fi9a_0ciw"/></g>`,
		"fallback": "kubai-line:notebook-tabs",
	});
}

export default Component;
