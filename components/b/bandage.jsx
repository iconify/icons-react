import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/g7yu56p0w.css';
import '../../css/p/p36h4vbij.css';
import '../../css/o/ol1atoh2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="g7yu56p0w"/><path class="p36h4vbij"/><path class="ol1atoh2o"/></g>`,
		"fallback": "kubai-line:bandage",
	});
}

export default Component;
