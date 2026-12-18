import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/neomnhd2j.css';
import '../../css/c/cz5j3p1ai.css';
import '../../css/y/yjagaxb7l.css';
import '../../css/s/s2aba_b7h.css';
import '../../css/b/b4ngbubxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="neomnhd2j"/><rect class="cz5j3p1ai"/><path class="yjagaxb7l"/><circle class="s2aba_b7h"/><path class="b4ngbubxg"/><line x1="11.25" x2="11.25" y1="3" y2="21"/></g>`,
		"fallback": "nodo:restroom",
	});
}

export default Component;
