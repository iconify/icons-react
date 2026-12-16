import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/x/x_pijpb5h.css';
import '../../css/k/k6e_yzbiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k x_pijpb5h"/><path class="k6e_yzbiw wm-a"/></g>`,
		"fallback": "withicons:hockey-gloss",
	});
}

export default Component;
