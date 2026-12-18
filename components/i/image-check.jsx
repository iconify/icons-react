import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h-u9ngbpy.css';
import '../../css/f/f7rg7mb1y.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/u/u3uu5ybwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h-u9ngbpy"/><path class="f7rg7mb1y"/><path class="tgic7sbbo"/><path class="u3uu5ybwn"/></g>`,
		"fallback": "kubai-line:image-check",
	});
}

export default Component;
