import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gstr1rbxr.css';
import '../../css/s/sozjuj7se.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/g/gh94tgb8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gstr1rbxr"/><path class="sozjuj7se"/><path class="tgic7sbbo"/><path class="gh94tgb8v"/></g>`,
		"fallback": "kubai-line:image-down",
	});
}

export default Component;
