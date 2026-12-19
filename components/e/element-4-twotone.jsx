import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ezh3i34yg.css';
import '../../css/h/halwysfuu.css';
import '../../css/u/umtbxibnz.css';
import '../../css/n/nklr4-bkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ezh3i34yg"/><path class="halwysfuu"/><path class="umtbxibnz"/><path class="nklr4-bkt"/></g>`,
		"fallback": "fmicon:element-4-twotone",
	});
}

export default Component;
