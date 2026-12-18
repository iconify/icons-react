import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ijenebmpr.css';
import '../../css/y/yjsbd8b2n.css';
import '../../css/t/t88z8mbby.css';
import '../../css/z/zlfye460d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ijenebmpr"/><path class="yjsbd8b2n"/><line x1="12" x2="12" y1="6.25" y2="7.5"/><circle class="t88z8mbby"/><path class="zlfye460d"/></g>`,
		"fallback": "nodo:pocket-watch",
	});
}

export default Component;
