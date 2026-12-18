import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j8wi1ivqh.css';
import '../../css/d/dud9cob-h.css';
import '../../css/t/t5azxzb5q.css';
import '../../css/x/x7d9ulbec.css';
import '../../css/l/lddkoqbmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="j8wi1ivqh"/><circle class="dud9cob-h"/><circle class="t5azxzb5q"/><circle class="x7d9ulbec"/><path class="lddkoqbmo"/></g>`,
		"fallback": "nodo:lottery",
	});
}

export default Component;
