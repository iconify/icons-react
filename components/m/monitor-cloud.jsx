import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s541yzbyt.css';
import '../../css/c/cetl_bc9d.css';
import '../../css/u/uo6i3xbdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s541yzbyt"/><path class="cetl_bc9d"/><path class="uo6i3xbdz"/></g>`,
		"fallback": "kubai-line:monitor-cloud",
	});
}

export default Component;
