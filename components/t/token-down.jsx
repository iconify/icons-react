import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-eyrzvrd.css';
import '../../css/n/nyuufxbnp.css';
import '../../css/f/fo8libcom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g-eyrzvrd"/><path class="nyuufxbnp"/><path class="fo8libcom"/></g>`,
		"fallback": "biskit:token-down",
	});
}

export default Component;
