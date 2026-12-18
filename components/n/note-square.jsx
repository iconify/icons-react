import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/q/qc-2beb3c.css';
import '../../css/m/m5g0owofy.css';
import '../../css/q/qk2usu8zm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="qc-2beb3c"/><path class="m5g0owofy"/><path class="qk2usu8zm"/></g>`,
		"fallback": "biskit:note-square",
	});
}

export default Component;
