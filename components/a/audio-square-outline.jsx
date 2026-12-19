import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/n/n9bjy_eny.css';
import '../../css/u/ukzlveggt.css';
import '../../css/y/yu3p_4b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="n9bjy_eny"/><path class="ukzlveggt"/><path class="yu3p_4b6v"/></g>`,
		"fallback": "fmicon:audio-square-outline",
	});
}

export default Component;
