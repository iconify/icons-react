import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umzeb1b-s.css';
import '../../css/i/i2zjz-hmw.css';
import '../../css/i/iejumf4qc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umzeb1b-s"/><path class="i2zjz-hmw"/><path class="iejumf4qc"/></g>`,
		"fallback": "biskit:folder-remove-2",
	});
}

export default Component;
