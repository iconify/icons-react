import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eky_rhbml.css';
import '../../css/y/ymr3e4byx.css';
import '../../css/k/kgay72b9k.css';
import '../../css/q/qv2acac0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eky_rhbml"/><path class="ymr3e4byx"/><path class="kgay72b9k"/><path class="qv2acac0n"/></g>`,
		"fallback": "kubai-line:traffic-light",
	});
}

export default Component;
