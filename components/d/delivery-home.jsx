import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtrmkew-b.css';
import '../../css/h/h601ctxlm.css';
import '../../css/z/zg56rbboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jtrmkew-b"/><rect class="h601ctxlm"/><path class="zg56rbboq"/></g>`,
		"fallback": "siunta:delivery-home",
	});
}

export default Component;
