import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jdu6p6bsz.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o9hhfhb2z.css';
import '../../css/w/wdh-ts3gg.css';
import '../../css/z/zknkt558b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jdu6p6bsz secondary"/><g class="dt0cm9dhy primary"><path class="o9hhfhb2z"/><path class="wdh-ts3gg"/><path class="zknkt558b"/></g>`,
		"fallback": "iconaut:image-alt-text-duo",
	});
}

export default Component;
