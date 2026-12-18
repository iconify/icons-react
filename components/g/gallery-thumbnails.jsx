import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vgdp-x22w.css';
import '../../css/q/qnstkfeye.css';
import '../../css/t/t_nu_ebnh.css';
import '../../css/r/rhb_rzxjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vgdp-x22w"/><path class="qnstkfeye"/><path class="t_nu_ebnh"/><path class="rhb_rzxjb"/></g>`,
		"fallback": "kubai-line:gallery-thumbnails",
	});
}

export default Component;
