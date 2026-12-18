import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/s-u_jmb5t.css';
import '../../css/q/qsuppzb3y.css';
import '../../css/s/sngttwbtj.css';
import '../../css/h/hb6u5n1bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="s-u_jmb5t"/><path class="qsuppzb3y"/><path class="sngttwbtj"/><path class="hb6u5n1bi"/></g>`,
		"fallback": "biskit:hammer-mint",
	});
}

export default Component;
