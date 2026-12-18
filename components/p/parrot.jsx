import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lr3eng_2l.css';
import '../../css/g/gl30gdc6t.css';
import '../../css/k/kmu9wdl4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lr3eng_2l"/><circle class="gl30gdc6t"/><path class="kmu9wdl4p"/><line x1="16" x2="16" y1="15" y2="19.35"/></g>`,
		"fallback": "nodo:parrot",
	});
}

export default Component;
