import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hkq0mxb2z.css';
import '../../css/q/qbknfqbkf.css';
import '../../css/i/i2atomrai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hkq0mxb2z wm-a"/><path class="qbknfqbkf wm-a"/><path class="i2atomrai wm-k"/>`,
		"fallback": "withicons-bauhaus:square-split-horizontal",
	});
}

export default Component;
