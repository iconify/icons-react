import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hdd__7b1d.css';
import '../../css/k/kybv6g2gj.css';
import '../../css/j/jwuruxbqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hdd__7b1d"/><path class="kybv6g2gj"/><path class="jwuruxbqn"/></g>`,
		"fallback": "kubai-line:webcam",
	});
}

export default Component;
