import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/l-aatkb9o.css';
import '../../css/d/de_5twb5z.css';
import '../../css/w/w12hrlbtf.css';
import '../../css/y/yg88fnbjh.css';
import '../../css/t/t8hw94r-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="l-aatkb9o"/><path class="de_5twb5z"/><path class="w12hrlbtf"/><path class="yg88fnbjh"/><path class="t8hw94r-d"/></g>`,
		"fallback": "matita:arrow-up-wide-narrow",
	});
}

export default Component;
