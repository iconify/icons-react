import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vnzpnob6b.css';
import '../../css/j/js_oh4-0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vnzpnob6b"/><path class="js_oh4-0l"/></g>`,
		"fallback": "matita:file-code",
	});
}

export default Component;
