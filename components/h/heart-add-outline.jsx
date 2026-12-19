import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/baf5hbbab.css';
import '../../css/v/vzf9tkl-b.css';
import '../../css/v/vxm7mrbra.css';
import '../../css/p/ptu9iebzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="baf5hbbab"/><path class="vzf9tkl-b"/><path class="vxm7mrbra"/><path class="ptu9iebzi"/></g>`,
		"fallback": "fmicon:heart-add-outline",
	});
}

export default Component;
