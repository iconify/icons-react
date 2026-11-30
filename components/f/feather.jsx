import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wnfek4chh.css';
import '../../css/a/ajxywea0x.css';
import '../../css/c/cm86drlls.css';
import '../../css/n/ngzepzics.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wnfek4chh"/><path class="ajxywea0x"/><path class="cm86drlls"/><path class="ngzepzics"/></g>`,
		"fallback": "kubai-line:feather",
	});
}

export default Component;
