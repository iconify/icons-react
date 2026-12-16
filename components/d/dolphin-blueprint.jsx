import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/fgu9wo3qh.css';
import '../../css/y/y-4wyehpd.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/s/sd0me9b0f.css';
import '../../css/y/y00fqxbnk.css';
import '../../css/e/eioyqts8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="fgu9wo3qh wm-deco"/><path class="wm-deco y-4wyehpd"/><path class="o7-ag87sb wm-deco"/><path class="sd0me9b0f wm-k"/><path class="wm-a y00fqxbnk"/><path class="eioyqts8g wm-k"/></g>`,
		"fallback": "withicons:dolphin-blueprint",
	});
}

export default Component;
