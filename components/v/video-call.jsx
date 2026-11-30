import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/szw936n8f.css';
import '../../css/g/gncw1djra.css';
import '../../css/b/bfd24ecsa.css';
import '../../css/s/s7ywvv5_y.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="szw936n8f"/><path class="gncw1djra"/><path class="bfd24ecsa"/><path class="s7ywvv5_y"/></g>`,
		"fallback": "kubai-duotone:video-call",
	});
}

export default Component;
