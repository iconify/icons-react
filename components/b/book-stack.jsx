import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/klfbabb-v.css';
import '../../css/t/tsgva-b6o.css';
import '../../css/z/zyk8r3b4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="klfbabb-v"/><path class="tsgva-b6o"/><path class="zyk8r3b4r"/></g>`,
		"fallback": "kubai-line:book-stack",
	});
}

export default Component;
