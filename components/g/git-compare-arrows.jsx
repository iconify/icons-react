import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/da6_0cvrr.css';
import '../../css/h/hx2-vlv2i.css';
import '../../css/x/xajm6y9-w.css';
import '../../css/t/tpd3dubks.css';
import '../../css/f/fyipiub-x.css';
import '../../css/y/yowr1tfxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="da6_0cvrr"/><path class="hx2-vlv2i"/><path class="xajm6y9-w"/><path class="tpd3dubks"/><path class="fyipiub-x"/><path class="yowr1tfxd"/></g>`,
		"fallback": "matita:git-compare-arrows",
	});
}

export default Component;
