import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wb7j6jjsl.css';
import '../../css/r/rey8gqfmm.css';
import '../../css/m/m8t543s1j.css';
import '../../css/b/bo3dkf5md.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wb7j6jjsl"/><circle class="rey8gqfmm"/><path class="m8t543s1j"/><circle class="bo3dkf5md"/></g>`,
		"fallback": "nodo:location-pins",
	});
}

export default Component;
