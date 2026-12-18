import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/abjfj1boq.css';
import '../../css/u/uvy0hk30z.css';
import '../../css/p/pwt6dbc5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="abjfj1boq"/><path class="uvy0hk30z"/><path class="pwt6dbc5c"/></g>`,
		"fallback": "nodo:wizard-hat",
	});
}

export default Component;
