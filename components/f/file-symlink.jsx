import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/ry5bw-w0k.css';
import '../../css/t/tlgubbcfe.css';
import '../../css/u/ucsrq0b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ry5bw-w0k"/><path class="tlgubbcfe"/><path class="ucsrq0b4j"/></g>`,
		"fallback": "matita:file-symlink",
	});
}

export default Component;
