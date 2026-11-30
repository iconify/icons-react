import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_dxmrock.css';
import '../../css/r/rlvecccmh.css';
import '../../css/l/lae7cbblk.css';
import '../../css/v/vr3nptb2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v_dxmrock"/><path class="rlvecccmh"/><path class="lae7cbblk"/><path class="vr3nptb2e"/></g>`,
		"fallback": "kubai-line:timer-reset",
	});
}

export default Component;
