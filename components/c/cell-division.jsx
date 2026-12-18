import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6tk72bic.css';
import '../../css/m/m1is5jemp.css';
import '../../css/x/x45ounoqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v6tk72bic"/><circle class="m1is5jemp"/><circle class="x45ounoqa"/></g>`,
		"fallback": "nodo:cell-division",
	});
}

export default Component;
