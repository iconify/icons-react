import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xirzbbbqu.css';
import '../../css/e/eeuv-m-yg.css';
import '../../css/z/zozbvbyun.css';
import '../../css/h/hf8sabc6u.css';
import '../../css/v/vjumf0bti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="xirzbbbqu"/><path class="eeuv-m-yg"/><path class="zozbvbyun"/></g><path class="hf8sabc6u"/><path class="vjumf0bti"/></g>`,
		"fallback": "fmicon:coin-2-twotone",
	});
}

export default Component;
