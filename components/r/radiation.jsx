import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k80irzboi.css';
import '../../css/c/cv5618b2e.css';
import '../../css/v/vc66o41hi.css';
import '../../css/a/a2bssgbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="k80irzboi"/><path class="cv5618b2e"/><path class="vc66o41hi"/><path class="a2bssgbwd"/></g>`,
		"fallback": "kubai-line:radiation",
	});
}

export default Component;
