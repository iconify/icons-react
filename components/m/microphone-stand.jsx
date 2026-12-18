import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wv5f_1brg.css';
import '../../css/i/ioiqa_z6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="wv5f_1brg"/><path class="ioiqa_z6w"/></g>`,
		"fallback": "nodo:microphone-stand",
	});
}

export default Component;
