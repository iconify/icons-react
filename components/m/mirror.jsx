import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vj2kckbae.css';
import '../../css/t/txynly0ld.css';
import '../../css/g/gm4-9d74a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vj2kckbae"/><path class="txynly0ld"/><path class="gm4-9d74a"/></g>`,
		"fallback": "kubai-duotone:mirror",
	});
}

export default Component;
