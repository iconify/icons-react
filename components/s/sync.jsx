import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e1jyo75vz.css';
import '../../css/c/cp8u76bgs.css';
import '../../css/t/tsi_0k82k.css';
import '../../css/b/bcn2rpbld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e1jyo75vz"/><path class="cp8u76bgs"/><path class="tsi_0k82k"/><path class="bcn2rpbld"/></g>`,
		"fallback": "kubai-line:sync",
	});
}

export default Component;
