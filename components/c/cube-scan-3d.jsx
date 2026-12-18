import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/j/jra3ukctg.css';
import '../../css/x/xyspd-b5f.css';
import '../../css/v/v6-1z05qy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cqm35ob4n"/><path class="jra3ukctg"/><path class="xyspd-b5f"/><path class="v6-1z05qy"/></g>`,
		"fallback": "biskit:cube-scan-3d",
	});
}

export default Component;
