import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v23yydbcm.css';
import '../../css/q/qaqtgfb1e.css';
import '../../css/g/gw3wqte7u.css';
import '../../css/g/g2xlnbb2m.css';
import '../../css/y/ynwlmubms.css';
import '../../css/z/zeqcvgbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v23yydbcm"/><rect class="qaqtgfb1e"/><path class="gw3wqte7u"/><circle class="g2xlnbb2m"/><circle class="ynwlmubms"/><path class="zeqcvgbvx"/></g>`,
		"fallback": "nodo:connected-car",
	});
}

export default Component;
