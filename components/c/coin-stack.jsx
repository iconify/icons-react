import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gshhg9z4j.css';
import '../../css/y/ya7b5bbvz.css';
import '../../css/i/i-n_isbuh.css';
import '../../css/o/orjx4sbmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gshhg9z4j"/><rect class="ya7b5bbvz"/><rect class="i-n_isbuh"/><rect class="orjx4sbmd"/></g>`,
		"fallback": "nodo:coin-stack",
	});
}

export default Component;
