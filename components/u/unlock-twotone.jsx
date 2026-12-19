import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4k4exb0q.css';
import '../../css/b/bcb3273on.css';
import '../../css/k/kjy1ahain.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k4k4exb0q"/><path class="bcb3273on"/><path class="kjy1ahain"/></g>`,
		"fallback": "fmicon:unlock-twotone",
	});
}

export default Component;
