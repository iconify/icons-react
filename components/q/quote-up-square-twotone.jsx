import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ywtnn6j6v.css';
import '../../css/u/u7funzg8e.css';
import '../../css/f/fpc7r3bwy.css';
import '../../css/e/e85mrvb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="ywtnn6j6v"/><path class="u7funzg8e"/><path class="fpc7r3bwy"/><path class="e85mrvb0l"/></g></g>`,
		"fallback": "fmicon:quote-up-square-twotone",
	});
}

export default Component;
