import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xshumrb2z.css';
import '../../css/o/oymndpbkv.css';
import '../../css/q/q4fh43jrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xshumrb2z"/><path class="oymndpbkv"/><path class="q4fh43jrp"/></g>`,
		"fallback": "biskit:ice-cream",
	});
}

export default Component;
