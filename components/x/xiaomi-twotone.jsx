import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/m/mugfzxpqv.css';
import '../../css/q/qt7x-3uss.css';
import '../../css/t/tnd0x2a1m.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="mugfzxpqv"/><path class="qt7x-3uss"/><path class="tnd0x2a1m"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:xiaomi-twotone",
	});
}

export default Component;
