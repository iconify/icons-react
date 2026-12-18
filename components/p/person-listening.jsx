import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvgyuccbp.css';
import '../../css/t/tnek6vbju.css';
import '../../css/x/xakajn6jw.css';
import '../../css/z/zronzxbwx.css';
import '../../css/c/cj4fujbqp.css';
import '../../css/q/quq81cdas.css';
import '../../css/q/q0l3frblo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="bvgyuccbp"/><path class="tnek6vbju"/><rect class="xakajn6jw"/><rect class="zronzxbwx"/><path class="cj4fujbqp"/><circle class="quq81cdas"/><path class="q0l3frblo"/></g>`,
		"fallback": "nodo:person-listening",
	});
}

export default Component;
