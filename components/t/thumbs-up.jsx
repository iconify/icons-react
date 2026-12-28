import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qnryatvxr.css';
import '../../css/z/zuct6cc2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qnryatvxr"/><path class="zuct6cc2r"/></g>`,
		"fallback": "kubai-line:thumbs-up",
	});
}

export default Component;
