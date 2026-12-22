import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c70d2lbwy.css';
import '../../css/g/gu5m7m5-i.css';
import '../../css/f/fpacl3b_n.css';
import '../../css/x/xdcffu_cn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="c70d2lbwy"/><path class="gu5m7m5-i"/><path class="fpacl3b_n"/><path class="xdcffu_cn"/></g>`,
		"fallback": "matita:circle-dollar-sign",
	});
}

export default Component;
