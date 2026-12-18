import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/emwxknbtj.css';
import '../../css/p/pu3irn6dr.css';
import '../../css/j/jfegs6osm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="emwxknbtj"/><path class="pu3irn6dr"/><path class="jfegs6osm"/></g>`,
		"fallback": "kubai-line:joystick",
	});
}

export default Component;
