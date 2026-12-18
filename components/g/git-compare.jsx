import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaji0abaq.css';
import '../../css/p/pmgxe6ilg.css';
import '../../css/c/c3vd_zb_n.css';
import '../../css/a/axq0ohbds.css';
import '../../css/e/esbmkmiyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="iaji0abaq"/><circle class="pmgxe6ilg"/><path class="c3vd_zb_n"/><path class="axq0ohbds"/><path class="esbmkmiyz"/></g>`,
		"fallback": "nodo:git-compare",
	});
}

export default Component;
