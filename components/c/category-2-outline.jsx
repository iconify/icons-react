import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qyyhfnb7a.css';
import '../../css/r/rgj48jfdl.css';
import '../../css/h/hzp9jpbyj.css';
import '../../css/j/jnecarbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qyyhfnb7a"/><path class="rgj48jfdl"/><path class="hzp9jpbyj"/><path class="jnecarbtn"/></g>`,
		"fallback": "fmicon:category-2-outline",
	});
}

export default Component;
