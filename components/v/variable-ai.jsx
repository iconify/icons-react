import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/coh70n0bg.css';
import '../../css/b/bz35gibtv.css';
import '../../css/d/d1c4-eb1c.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="coh70n0bg"/><path class="bz35gibtv"/><path class="d1c4-eb1c"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:variable-ai",
	});
}

export default Component;
