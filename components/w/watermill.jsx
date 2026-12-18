import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxlu8obxp.css';
import '../../css/e/eukjh6xip.css';
import '../../css/n/n7hzxjbsn.css';
import '../../css/x/xkgpuwl6p.css';
import '../../css/d/daf106bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hxlu8obxp"/><circle class="eukjh6xip"/><path class="n7hzxjbsn"/><rect class="xkgpuwl6p"/><path class="daf106bif"/></g>`,
		"fallback": "nodo:watermill",
	});
}

export default Component;
