import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylmtgm27f.css';
import '../../css/c/ckrpholnh.css';
import '../../css/h/htszbdcbv.css';
import '../../css/e/eu9dhly6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ylmtgm27f"/><path class="ckrpholnh"/><circle class="htszbdcbv"/><line x1="6" x2="11.5" y1="16.5" y2="16.5"/><circle class="eu9dhly6s"/></g>`,
		"fallback": "nodo:optical-drive",
	});
}

export default Component;
