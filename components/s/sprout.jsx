import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r--dn2bkx.css';
import '../../css/s/s4jww4baa.css';
import '../../css/a/agtqmjp6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r--dn2bkx"/><path class="s4jww4baa"/><path class="agtqmjp6z"/></g>`,
		"fallback": "kubai-line:sprout",
	});
}

export default Component;
