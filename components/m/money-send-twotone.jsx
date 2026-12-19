import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pydbh-b2j.css';
import '../../css/e/eejdtzbtg.css';
import '../../css/q/qw615ibbd.css';
import '../../css/t/t06n-6bpb.css';
import '../../css/r/r0t3nyc4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="pydbh-b2j"/><path class="eejdtzbtg"/></g><path class="qw615ibbd"/><path class="t06n-6bpb"/><path class="r0t3nyc4v"/></g>`,
		"fallback": "fmicon:money-send-twotone",
	});
}

export default Component;
