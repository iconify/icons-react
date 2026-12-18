import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5g6cpb9d.css';
import '../../css/h/hvc5gcu2o.css';
import '../../css/t/tyhetpb4e.css';
import '../../css/q/qlgb82nbp.css';
import '../../css/t/tpxt-toxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b5g6cpb9d"/><circle class="hvc5gcu2o"/><circle class="tyhetpb4e"/><circle class="qlgb82nbp"/><path class="tpxt-toxb"/></g>`,
		"fallback": "nodo:topology-ring",
	});
}

export default Component;
