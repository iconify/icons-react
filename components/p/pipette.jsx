import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mzt_ykb1h.css';
import '../../css/a/aa4m-vh6w.css';
import '../../css/c/cd1w02bbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mzt_ykb1h"/><path class="aa4m-vh6w"/><path class="cd1w02bbt"/></g>`,
		"fallback": "kubai-line:pipette",
	});
}

export default Component;
