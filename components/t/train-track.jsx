import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ik271zb2w.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/l/l083t_yqb.css';
import '../../css/m/mv7cedcof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ik271zb2w"/><path class="hw_sn9wmj"/><path class="l083t_yqb"/><path class="mv7cedcof"/></g>`,
		"fallback": "kubai-line:train-track",
	});
}

export default Component;
