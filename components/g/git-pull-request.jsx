import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_n4-zbul.css';
import '../../css/j/j1qhw3jqq.css';
import '../../css/c/cimmn2s7e.css';
import '../../css/p/p9zo7qrsa.css';
import '../../css/g/gi93r_b4g.css';
import '../../css/p/pvv1x3jxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_n4-zbul"/><path class="j1qhw3jqq"/><path class="cimmn2s7e"/><path class="p9zo7qrsa"/><path class="gi93r_b4g"/><path class="pvv1x3jxh"/></g>`,
		"fallback": "biskit:git-pull-request",
	});
}

export default Component;
