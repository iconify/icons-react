import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vpfjxxpbn.css';
import '../../css/u/ueliupbxy.css';
import '../../css/q/ql4cwj-op.css';
import '../../css/s/s98opmbyr.css';
import '../../css/j/jpnx1yvvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vpfjxxpbn"/><path class="ueliupbxy"/><path class="ql4cwj-op"/><path class="s98opmbyr"/><path class="jpnx1yvvu"/></g>`,
		"fallback": "kubai-line:air-conditioner",
	});
}

export default Component;
