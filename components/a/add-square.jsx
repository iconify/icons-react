import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/t6fh4vq2b.css';
import '../../css/z/zbm-99brt.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="t6fh4vq2b"/><path class="zbm-99brt"/><path class="yl6o83_mn"/></g>`,
		"fallback": "biskit:add-square",
	});
}

export default Component;
