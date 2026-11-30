import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y78v1_bsg.css';
import '../../css/g/gpjgzbb6a.css';
import '../../css/y/yz669ksoi.css';
import '../../css/x/xp7e9q5sr.css';
import '../../css/f/fqux-actf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y78v1_bsg"/><path class="gpjgzbb6a"/><path class="yz669ksoi"/><path class="xp7e9q5sr"/><path class="fqux-actf"/></g>`,
		"fallback": "kubai-line:ladybug",
	});
}

export default Component;
