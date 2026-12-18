import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w9-y7wb_f.css';
import '../../css/f/fm46qcbzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w9-y7wb_f"/><path class="fm46qcbzg"/></g>`,
		"fallback": "biskit:camera-rotate",
	});
}

export default Component;
