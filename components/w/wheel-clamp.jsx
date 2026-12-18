import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g4hwrbc9t.css';
import '../../css/p/pwxdfk5_k.css';
import '../../css/w/w65cf1buf.css';
import '../../css/h/hzts-rb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g4hwrbc9t"/><circle class="pwxdfk5_k"/><rect class="w65cf1buf"/><line x1="10.75" x2="14.25" y1="12" y2="12"/><circle class="hzts-rb0q"/></g>`,
		"fallback": "nodo:wheel-clamp",
	});
}

export default Component;
