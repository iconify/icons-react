import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iot770bfd.css';
import '../../css/p/peiq2hfxm.css';
import '../../css/j/jy_hihb_a.css';
import '../../css/e/ee9245bak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="iot770bfd"/><circle class="peiq2hfxm"/><circle class="jy_hihb_a"/><path class="ee9245bak"/></g>`,
		"fallback": "nodo:roadmap",
	});
}

export default Component;
