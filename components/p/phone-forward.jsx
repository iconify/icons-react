import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/o/o-kav60rn.css';
import '../../css/t/twh8yufuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgi6rxzak"/><path class="o-kav60rn"/><path class="twh8yufuk"/></g>`,
		"fallback": "nodo:phone-forward",
	});
}

export default Component;
