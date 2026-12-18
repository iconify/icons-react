import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w7c112b8z.css';
import '../../css/a/a3m6_obqw.css';
import '../../css/t/twt0pqo2t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="w7c112b8z"/><path class="a3m6_obqw"/><line x1="15" x2="20.5" y1="12" y2="12"/><path class="twt0pqo2t"/></g>`,
		"fallback": "nodo:trigger",
	});
}

export default Component;
