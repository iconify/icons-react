import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/j/jowwnoefw.css';
import '../../css/d/dqb8fcb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="jowwnoefw"/><path class="dqb8fcb6d"/></g>`,
		"fallback": "biskit:double-chevron-down-circle",
	});
}

export default Component;
