import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gaz0l7mgl.css';
import '../../css/i/i231l3b7a.css';
import '../../css/r/rl_ngsqay.css';
import '../../css/l/lhegfctce.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gaz0l7mgl"/><path class="i231l3b7a"/><path class="rl_ngsqay"/><path class="lhegfctce"/>`,
		"fallback": "flag:jm-1x1",
	});
}

export default Component;
