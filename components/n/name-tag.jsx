import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqlx9abjh.css';
import '../../css/k/k9-7e2bmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lqlx9abjh"/><line x1="2.5" x2="21.5" y1="9.5" y2="9.5"/><path class="k9-7e2bmt"/></g>`,
		"fallback": "nodo:name-tag",
	});
}

export default Component;
