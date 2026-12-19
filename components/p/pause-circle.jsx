import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8qunufkg.css';
import '../../css/f/f3v-9rb4v.css';
import '../../css/u/uk2u-kbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e8qunufkg"/><path class="f3v-9rb4v"/><path class="uk2u-kbym"/></g>`,
		"fallback": "fmicon:pause-circle",
	});
}

export default Component;
