import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p35ubbbym.css';
import '../../css/z/z3w18cbdh.css';
import '../../css/x/xhx6pfbaq.css';
import '../../css/i/igrfgna9j.css';
import '../../css/j/jxvcoac0h.css';
import '../../css/s/sov632box.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p35ubbbym"/><circle class="z3w18cbdh"/><circle class="xhx6pfbaq"/><circle class="igrfgna9j"/><circle class="jxvcoac0h"/><circle class="sov632box"/></g>`,
		"fallback": "nodo:region",
	});
}

export default Component;
