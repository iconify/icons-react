import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oum6gg7lz.css';
import '../../css/s/s91pdebxh.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oum6gg7lz"/><path class="s91pdebxh"/><path class="tgic7sbbo"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:image-ai",
	});
}

export default Component;
