import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqlx9abjh.css';
import '../../css/a/ajahfdc4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lqlx9abjh"/><line x1="8.5" x2="8.5" y1="5" y2="19"/><line x1="2.5" x2="21.5" y1="11" y2="11"/><path class="ajahfdc4i"/></g>`,
		"fallback": "nodo:gift-card",
	});
}

export default Component;
