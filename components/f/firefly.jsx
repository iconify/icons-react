import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c15actb7e.css';
import '../../css/e/et1qazvhu.css';
import '../../css/k/ksjf3tivj.css';
import '../../css/d/d46bofbbg.css';
import '../../css/f/f-n35m2hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c15actb7e"/><rect class="et1qazvhu"/><path class="ksjf3tivj"/><circle class="d46bofbbg"/><path class="f-n35m2hz"/></g>`,
		"fallback": "nodo:firefly",
	});
}

export default Component;
