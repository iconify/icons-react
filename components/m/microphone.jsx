import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvw1a-bho.css';
import '../../css/j/jitv92tyi.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvw1a-bho"/><path class="jitv92tyi"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/></g>`,
		"fallback": "biskit:microphone",
	});
}

export default Component;
