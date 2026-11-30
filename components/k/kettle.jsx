import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qp9ff7ror.css';
import '../../css/u/uupojlb3d.css';
import '../../css/n/nukutjtel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qp9ff7ror"/><path class="uupojlb3d"/><path class="nukutjtel"/></g>`,
		"fallback": "kubai-line:kettle",
	});
}

export default Component;
