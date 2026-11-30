import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_vr8ubug.css';
import '../../css/m/mc4d_8bse.css';
import '../../css/w/wy161bcyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b_vr8ubug"/><path class="mc4d_8bse"/><path class="wy161bcyj"/></g>`,
		"fallback": "kubai-line:folder-user",
	});
}

export default Component;
