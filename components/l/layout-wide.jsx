import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqlx9abjh.css';
import '../../css/z/zbm063b6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lqlx9abjh"/><line x1="6" x2="18" y1="12" y2="12"/><path class="zbm063b6y"/></g>`,
		"fallback": "nodo:layout-wide",
	});
}

export default Component;
