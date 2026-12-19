import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hikztag2p.css';
import '../../css/g/gcjuodbvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hikztag2p"/><path class="gcjuodbvw"/></g>`,
		"fallback": "fmicon:pause-twotone",
	});
}

export default Component;
