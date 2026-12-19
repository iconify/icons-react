import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hia6njbkj.css';
import '../../css/a/af3vpsbuk.css';
import '../../css/g/g11fpbcpl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hia6njbkj"/><path class="af3vpsbuk"/><path class="g11fpbcpl"/></g>`,
		"fallback": "fmicon:logout-outline",
	});
}

export default Component;
