import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/g2kbqnuya.css';
import '../../css/n/nge5cfbll.css';
import '../../css/b/b0v5cf8qu.css';
import '../../css/s/sfryzzoev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="g2kbqnuya wm-deco"/><path class="nge5cfbll wm-deco"/><path class="b0v5cf8qu wm-k"/><path class="sfryzzoev wm-a"/></g>`,
		"fallback": "withicons:wallet-minimal-blueprint",
	});
}

export default Component;
