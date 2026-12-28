import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nnowgh76h.css';
import '../../css/p/pbk7-1i3d.css';
import '../../css/t/tkrdq-y6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nnowgh76h"/><path class="pbk7-1i3d"/><path class="tkrdq-y6u"/></g>`,
		"fallback": "kubai-line:switch-camera",
	});
}

export default Component;
