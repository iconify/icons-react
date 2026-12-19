import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hr_8uac8e.css';
import '../../css/q/qsz7jbc9l.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/n/nks7ho0yk.css';
import '../../css/s/sgkay8oxt.css';
import '../../css/r/r51_-tz8q.css';
import '../../css/v/vy4d7oazz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hr_8uac8e"/><path class="qsz7jbc9l"/><path class="h7wqe9wcf"/><path class="nks7ho0yk"/><path class="sgkay8oxt"/><path class="r51_-tz8q"/><path class="vy4d7oazz"/></g>`,
		"fallback": "fmicon:money-change",
	});
}

export default Component;
