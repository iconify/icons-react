import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j50sl28ol.css';
import '../../css/p/pyxn5kb2t.css';
import '../../css/a/a7f2abcjc.css';
import '../../css/l/lktylkq7z.css';
import '../../css/h/hsr8babyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j50sl28ol"/><path class="pyxn5kb2t"/><circle class="a7f2abcjc"/><circle class="lktylkq7z"/><circle class="hsr8babyg"/></g>`,
		"fallback": "nodo:bubble-wrap",
	});
}

export default Component;
