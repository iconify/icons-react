import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gd200fb-l.css';
import '../../css/a/alw4oxb8k.css';
import '../../css/s/saic09bte.css';
import '../../css/n/nqdpnlb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gd200fb-l"/><path class="alw4oxb8k"/><path class="saic09bte"/><path class="nqdpnlb9g"/></g>`,
		"fallback": "kubai-line:ev-charger",
	});
}

export default Component;
