import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/zqwur5xla.css';
import '../../css/e/erae3eh7p.css';
import '../../css/x/x4e0f3b4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="zqwur5xla"/><path class="erae3eh7p"/><path class="x4e0f3b4m"/></g>`,
		"fallback": "fmicon:finger-cricle-twotone",
	});
}

export default Component;
