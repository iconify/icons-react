import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pyjlgdccy.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ipdsinmlv.css';
import '../../css/l/l4b4glbap.css';
import '../../css/n/nh-ht0a3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pyjlgdccy"/><g class="n52mgrb1s"><path class="ipdsinmlv"/><path class="l4b4glbap"/><path class="nh-ht0a3d"/></g></g>`,
		"fallback": "fmicon:plug-twotone",
	});
}

export default Component;
