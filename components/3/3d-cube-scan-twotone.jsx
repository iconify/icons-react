import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dx91_kbot.css';
import '../../css/l/lyu6bggkx.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tmxsr7y-b.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/r/rx479abtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dx91_kbot"/><path class="lyu6bggkx"/><g class="n52mgrb1s"><path class="tmxsr7y-b"/><path class="cqm35ob4n"/><path class="rx479abtn"/></g></g>`,
		"fallback": "fmicon:3d-cube-scan-twotone",
	});
}

export default Component;
