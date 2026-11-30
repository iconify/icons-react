import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f6vb6fbhx.css';
import '../../css/q/qk16mlbev.css';
import '../../css/a/a1g2mucdv.css';
import '../../css/p/p4i01cbqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f6vb6fbhx"/><path class="qk16mlbev"/><path class="a1g2mucdv"/><path class="p4i01cbqk"/></g>`,
		"fallback": "kubai-line:gamepad-directional",
	});
}

export default Component;
