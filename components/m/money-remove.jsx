import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/y/ytx9onbtr.css';
import '../../css/p/p21g57lsm.css';
import '../../css/c/chr44dc9x.css';
import '../../css/e/e9qvj-76k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h7wqe9wcf"/><path class="ytx9onbtr"/><path class="p21g57lsm"/><path class="chr44dc9x"/><path class="e9qvj-76k"/></g>`,
		"fallback": "biskit:money-remove",
	});
}

export default Component;
