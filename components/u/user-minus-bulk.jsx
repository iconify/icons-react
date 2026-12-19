import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xmlttj-tt.css';
import '../../css/v/vq0lvabrm.css';
import '../../css/z/z09_jkr6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xmlttj-tt"/><path class="vq0lvabrm"/><path class="z09_jkr6y"/></g>`,
		"fallback": "fmicon:user-minus-bulk",
	});
}

export default Component;
