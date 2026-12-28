import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xtvlefbra.css';
import '../../css/q/qi19k-lna.css';
import '../../css/t/tu8nkubje.css';
import '../../css/t/t5ntu16pc.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xtvlefbra"/><path class="qi19k-lna"/><path class="tu8nkubje"/><path class="t5ntu16pc"/>`,
		"fallback": "flag:lr-4x3",
	});
}

export default Component;
