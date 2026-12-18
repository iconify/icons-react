import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zw-8x0jhh.css';
import '../../css/c/crgay2beg.css';
import '../../css/l/l2dl_i58c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zw-8x0jhh"/><line x1="7.75" x2="16.25" y1="15" y2="15"/><circle class="crgay2beg"/><circle class="l2dl_i58c"/><line x1="4.75" x2="18.75" y1="10.5" y2="10.5"/><line x1="9.75" x2="9.75" y1="7" y2="10.5"/><line x1="13.5" x2="13.5" y1="7" y2="10.5"/></g>`,
		"fallback": "nodo:limousine",
	});
}

export default Component;
