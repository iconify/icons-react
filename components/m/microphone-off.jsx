import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c6ltpw1_m.css';
import '../../css/s/st47hk5mz.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';
import '../../css/d/dc_3j87-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c6ltpw1_m"/><path class="st47hk5mz"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/><path class="dc_3j87-t"/></g>`,
		"fallback": "biskit:microphone-off",
	});
}

export default Component;
