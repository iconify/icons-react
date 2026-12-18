import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vtu-qnpey.css';
import '../../css/b/b3w9vxphx.css';
import '../../css/d/dd9xpztvn.css';
import '../../css/v/vpb859b3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vtu-qnpey"/><path class="b3w9vxphx"/><path class="dd9xpztvn"/><path class="vpb859b3p"/>`,
		"fallback": "pikaicons:reddit-new-duo-stroke",
	});
}

export default Component;
