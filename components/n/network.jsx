import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bn5cj-ban.css';
import '../../css/c/czgzx9bfv.css';
import '../../css/l/lbns4rj2x.css';
import '../../css/o/owgnjgb-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bn5cj-ban"/><path class="czgzx9bfv"/><path class="lbns4rj2x"/><path class="owgnjgb-y"/></g>`,
		"fallback": "kubai-line:network",
	});
}

export default Component;
