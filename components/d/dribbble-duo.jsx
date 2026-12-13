import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ue-y_qbxn.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v1ov_2b_c.css';
import '../../css/e/e_f664fei.css';
import '../../css/k/kh56w5n2z.css';
import '../../css/z/zwh14-nfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary ue-y_qbxn"/><g class="dt0cm9dhy primary"><path class="v1ov_2b_c"/><path class="e_f664fei"/><path class="kh56w5n2z"/><path class="zwh14-nfh"/></g>`,
		"fallback": "iconaut:dribbble-duo",
	});
}

export default Component;
