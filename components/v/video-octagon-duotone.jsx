import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fxgt72b1w.css';
import '../../css/x/xbpobiblg.css';
import '../../css/e/ex02seboz.css';
import '../../css/z/zug7d7c9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fxgt72b1w"/><path class="xbpobiblg"/></g><path class="ex02seboz"/><path class="zug7d7c9c"/></g>`,
		"fallback": "fmicon:video-octagon-duotone",
	});
}

export default Component;
