import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yl6o83_mn.css';
import '../../css/z/zxvr19qbr.css';
import '../../css/o/oj0mme7cg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="yl6o83_mn"/><path class="zxvr19qbr"/><path class="oj0mme7cg"/></g>`,
		"fallback": "biskit:close-square",
	});
}

export default Component;
