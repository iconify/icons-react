import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xkaaui8kv.css';
import '../../css/p/ps21-wgtl.css';
import '../../css/c/cjeufchxw.css';
import '../../css/i/ibug3tbvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xkaaui8kv"/><path class="ps21-wgtl"/><path class="cjeufchxw"/><path class="ibug3tbvs"/></g>`,
		"fallback": "kubai-line:image-play",
	});
}

export default Component;
