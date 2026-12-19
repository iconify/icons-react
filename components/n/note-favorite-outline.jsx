import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/j/j76zg7bdp.css';
import '../../css/j/j9oze8cld.css';
import '../../css/a/ap4kvzbfp.css';
import '../../css/j/j-ruyk91d.css';
import '../../css/d/dvf0dzbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="j76zg7bdp"/><path class="j9oze8cld"/><path class="ap4kvzbfp"/><path class="j-ruyk91d"/><path class="dvf0dzbpb"/></g>`,
		"fallback": "fmicon:note-favorite-outline",
	});
}

export default Component;
