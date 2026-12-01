import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ew56alopc.css';
import '../../css/k/kvmuxdafb.css';
import '../../css/c/c3v_g_mjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ew56alopc"/><path class="kvmuxdafb"/><circle class="c3v_g_mjq"/></g>`,
		"fallback": "lucide:person-running",
	});
}

export default Component;
