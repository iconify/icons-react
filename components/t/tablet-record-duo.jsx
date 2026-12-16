import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/birw7sbpe.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k1hhh3sgw.css';
import '../../css/o/oqa_14bzb.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="birw7sbpe secondary"/><g class="dt0cm9dhy primary"><path class="k1hhh3sgw"/><path class="oqa_14bzb"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`,
		"fallback": "iconaut:tablet-record-duo",
	});
}

export default Component;
