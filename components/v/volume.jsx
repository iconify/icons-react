import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fs8_-1bad.css';
import '../../css/i/ioiq-rghh.css';
import '../../css/p/panzdpb-z.css';
import '../../css/n/nnfb2-c_s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fs8_-1bad"/><path class="ioiq-rghh"/><path class="panzdpb-z"/><path class="nnfb2-c_s"/></g>`,
		"fallback": "kubai-duotone:volume",
	});
}

export default Component;
