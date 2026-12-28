import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qqo_8oucu.css';
import '../../css/i/i3bj38btk.css';
import '../../css/g/gyh73ybbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qqo_8oucu"/><path class="i3bj38btk"/><path class="gyh73ybbm"/></g>`,
		"fallback": "kubai-line:factory",
	});
}

export default Component;
