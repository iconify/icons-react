import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yhywk9bjh.css';
import '../../css/o/ou_oetbxk.css';
import '../../css/a/acfajeblw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yhywk9bjh"/><path class="ou_oetbxk"/><path class="acfajeblw"/></g>`,
		"fallback": "kubai-line:user-star",
	});
}

export default Component;
