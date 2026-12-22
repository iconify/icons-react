import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/upahg7b1g.css';
import '../../css/o/oq6ithrdf.css';
import '../../css/p/pnu12zbab.css';
import '../../css/y/yylr_jlcc.css';
import '../../css/m/m087_w3ah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="upahg7b1g"/><path class="oq6ithrdf"/><path class="pnu12zbab"/><path class="yylr_jlcc"/><path class="m087_w3ah"/></g>`,
		"fallback": "matita:cloud-alert",
	});
}

export default Component;
