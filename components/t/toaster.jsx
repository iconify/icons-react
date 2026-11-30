import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b61emjl8w.css';
import '../../css/l/l03mr5b-w.css';
import '../../css/z/zadosw55e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="b61emjl8w"/><path class="l03mr5b-w"/><path class="zadosw55e"/></g>`,
		"fallback": "kubai-line:toaster",
	});
}

export default Component;
