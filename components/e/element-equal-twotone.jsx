import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vsf3-37cx.css';
import '../../css/c/cofqi8b4z.css';
import '../../css/p/pp5zg7b4a.css';
import '../../css/b/b9ei8ubnf.css';
import '../../css/t/tn6zisqjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="vsf3-37cx"/><path class="cofqi8b4z"/><path class="pp5zg7b4a"/><path class="b9ei8ubnf"/><path class="tn6zisqjo"/></g>`,
		"fallback": "fmicon:element-equal-twotone",
	});
}

export default Component;
