import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t5m04g1yw.css';
import '../../css/i/io-lkp2ru.css';
import '../../css/s/sp94nrhdh.css';
import '../../css/q/qigzvwbrb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t5m04g1yw"/><path class="io-lkp2ru"/><path class="sp94nrhdh"/><circle class="qigzvwbrb"/></g>`,
		"fallback": "nodo:burst",
	});
}

export default Component;
