import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rvoox-vmf.css';
import '../../css/k/kwtyjppis.css';
import '../../css/g/g4dv6tdfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rvoox-vmf"/><path class="kwtyjppis"/><path class="g4dv6tdfj"/></g>`,
		"fallback": "kubai-line:cctv",
	});
}

export default Component;
