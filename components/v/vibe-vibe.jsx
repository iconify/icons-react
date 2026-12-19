import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/w/wojd4nwkr.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/m/mjwn_yfiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="wojd4nwkr"/><path class="ey-iqibqg"/><path class="mjwn_yfiq"/></g>`,
		"fallback": "fmicon:vibe-vibe",
	});
}

export default Component;
