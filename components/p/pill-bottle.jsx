import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr6jqprto.css';
import '../../css/z/zm1-m4fsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wr6jqprto"/><path class="zm1-m4fsa"/></g>`,
		"fallback": "nodo:pill-bottle",
	});
}

export default Component;
