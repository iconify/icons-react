import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzsz4_pty.css';
import '../../css/p/pvs352big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mzsz4_pty"/><path class="pvs352big"/></g>`,
		"fallback": "biskit:moon-stars",
	});
}

export default Component;
