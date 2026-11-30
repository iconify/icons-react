import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tr-llxb7d.css';
import '../../css/s/s754_e28e.css';
import '../../css/m/my3isbcss.css';
import '../../css/k/k_rzksp5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tr-llxb7d"/><path class="s754_e28e"/><path class="my3isbcss"/><path class="k_rzksp5v"/></g>`,
		"fallback": "kubai-line:plant",
	});
}

export default Component;
