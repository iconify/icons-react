import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z2f49ubtf.css';
import '../../css/v/v8uxizbqe.css';
import '../../css/e/e31ca-g3z.css';
import '../../css/b/bpq1wdbya.css';
import '../../css/c/cjzjt3btl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="z2f49ubtf"/><circle class="v8uxizbqe"/><path class="e31ca-g3z"/><circle class="bpq1wdbya"/><path class="cjzjt3btl"/></g>`,
		"fallback": "nodo:go-kart",
	});
}

export default Component;
