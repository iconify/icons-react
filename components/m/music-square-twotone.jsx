import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/iz-irbb6x.css';
import '../../css/p/pf2vhcbyc.css';
import '../../css/d/dltaxmv6g.css';
import '../../css/a/am4tceb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2cmpqgbf"/><g class="n52mgrb1s"><path class="iz-irbb6x"/><path class="pf2vhcbyc"/><path class="dltaxmv6g"/><path class="am4tceb4g"/></g></g>`,
		"fallback": "fmicon:music-square-twotone",
	});
}

export default Component;
