import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mp6b4ssxb.css';
import '../../css/v/vve861box.css';
import '../../css/w/wa-wx7bva.css';
import '../../css/y/y9l4gd35k.css';
import '../../css/y/yq6q8ktmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mp6b4ssxb"/><circle class="vve861box"/><circle class="wa-wx7bva"/><circle class="y9l4gd35k"/><circle class="yq6q8ktmy"/></g>`,
		"fallback": "nodo:hairbrush",
	});
}

export default Component;
