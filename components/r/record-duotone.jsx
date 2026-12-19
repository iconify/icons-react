import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dm6bfyuzq.css';
import '../../css/o/o81_zh5ru.css';
import '../../css/r/r7rc9kbxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dm6bfyuzq"/><path class="o81_zh5ru"/></g><path class="r7rc9kbxs"/></g>`,
		"fallback": "fmicon:record-duotone",
	});
}

export default Component;
