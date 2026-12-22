import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n9f5zh5ki.css';
import '../../css/j/jkndrg20y.css';
import '../../css/l/lqj198tgx.css';
import '../../css/z/zcr1x735a.css';
import '../../css/k/k1iarubwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n9f5zh5ki"/><path class="jkndrg20y"/><path class="lqj198tgx"/><path class="zcr1x735a"/><path class="k1iarubwk"/></g>`,
		"fallback": "matita:ticket-check",
	});
}

export default Component;
