import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tkih76bgk.css';
import '../../css/l/lgl8geypu.css';
import '../../css/a/aobt44f-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tkih76bgk"/><path class="lgl8geypu"/><path class="aobt44f-f"/></g>`,
		"fallback": "matita:voicemail",
	});
}

export default Component;
