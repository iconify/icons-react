import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg6hyubxb.css';
import '../../css/q/qgj6ntf8k.css';
import '../../css/z/zo7_-_btx.css';
import '../../css/q/qa-o63bmg.css';
import '../../css/u/uwx89w59x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gg6hyubxb"/><path class="qgj6ntf8k"/><path class="zo7_-_btx"/><path class="qa-o63bmg"/><path class="uwx89w59x"/></g>`,
		"fallback": "fmicon:card-tick",
	});
}

export default Component;
