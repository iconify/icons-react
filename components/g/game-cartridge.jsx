import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_mj4-7og.css';
import '../../css/d/ds_nbdcaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_mj4-7og"/><rect class="ds_nbdcaf"/><line x1="9" x2="15" y1="5.75" y2="5.75"/></g>`,
		"fallback": "nodo:game-cartridge",
	});
}

export default Component;
