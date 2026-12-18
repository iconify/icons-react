import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg2cn_4oi.css';
import '../../css/f/foi072b4s.css';
import '../../css/p/pt_0s3b1d.css';
import '../../css/j/jd0ejqbko.css';
import '../../css/e/efs8xfsoz.css';
import '../../css/e/e50h8yver.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gg2cn_4oi"/><circle class="foi072b4s"/><line x1="6.75" x2="12.25" y1="6" y2="6"/><circle class="pt_0s3b1d"/><circle class="jd0ejqbko"/><line x1="9.75" x2="17.25" y1="12" y2="12"/><circle class="efs8xfsoz"/><circle class="e50h8yver"/><line x1="6.5" x2="10.75" y1="18" y2="18"/></g>`,
		"fallback": "nodo:chart-dumbbell",
	});
}

export default Component;
