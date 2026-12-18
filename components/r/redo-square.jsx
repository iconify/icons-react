import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t7ay8db1g.css';
import '../../css/q/qsx9d9hvq.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t7ay8db1g"/><path class="qsx9d9hvq"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:redo-square",
	});
}

export default Component;
