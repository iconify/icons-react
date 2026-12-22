import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/towfugbyt.css';
import '../../css/g/g4nsuybrh.css';
import '../../css/p/pc6uotc-e.css';
import '../../css/x/xe-_1__2y.css';
import '../../css/e/el4b7tbtn.css';
import '../../css/c/cg7cmgbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="towfugbyt"/><path class="g4nsuybrh"/><path class="pc6uotc-e"/><path class="xe-_1__2y"/><path class="el4b7tbtn"/><path class="cg7cmgbcc"/></g>`,
		"fallback": "matita:unlink",
	});
}

export default Component;
