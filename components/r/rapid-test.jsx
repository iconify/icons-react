import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n7p84ob5d.css';
import '../../css/o/o1-_w_50u.css';
import '../../css/z/zeg2-7bzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="n7p84ob5d"/><rect class="o1-_w_50u"/><line x1="9.75" x2="14.25" y1="8.25" y2="8.25"/><line x1="9.75" x2="14.25" y1="11.25" y2="11.25"/><circle class="zeg2-7bzq"/></g>`,
		"fallback": "nodo:rapid-test",
	});
}

export default Component;
