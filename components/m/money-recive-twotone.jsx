import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pydbh-b2j.css';
import '../../css/e/eejdtzbtg.css';
import '../../css/q/qw615ibbd.css';
import '../../css/n/n9eynabba.css';
import '../../css/w/wvtaks09a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="pydbh-b2j"/><path class="eejdtzbtg"/></g><path class="qw615ibbd"/><path class="n9eynabba"/><path class="wvtaks09a"/></g>`,
		"fallback": "fmicon:money-recive-twotone",
	});
}

export default Component;
