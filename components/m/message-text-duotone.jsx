import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s1mgorbzc.css';
import '../../css/a/ath5u6ydn.css';
import '../../css/a/ame31xb3f.css';
import '../../css/x/xf8f3e6ax.css';
import '../../css/b/brokqlbmx.css';
import '../../css/u/uzu3trhaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s1mgorbzc"/><path class="ath5u6ydn"/><path class="ame31xb3f"/></g><path class="xf8f3e6ax"/><path class="brokqlbmx"/><path class="uzu3trhaw"/></g>`,
		"fallback": "fmicon:message-text-duotone",
	});
}

export default Component;
