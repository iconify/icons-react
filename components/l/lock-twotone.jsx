import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvcwjnbeg.css';
import '../../css/k/kjy1ahain.css';
import '../../css/k/k4k4exb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xvcwjnbeg"/><path class="kjy1ahain"/><path class="k4k4exb0q"/></g>`,
		"fallback": "fmicon:lock-twotone",
	});
}

export default Component;
