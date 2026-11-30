import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f8dfejiid.css';
import '../../css/m/mv7cedcof.css';
import '../../css/l/lqt_0pb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f8dfejiid"/><path class="mv7cedcof"/><path class="lqt_0pb7v"/></g>`,
		"fallback": "kubai-line:film",
	});
}

export default Component;
