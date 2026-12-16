import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l8e4-mbup.css';
import '../../css/i/i7hob057o.css';
import '../../css/p/pif1rxb3f.css';
import '../../css/x/xzt5jp8vw.css';
import '../../css/d/d_skvxfys.css';
import '../../css/l/le9sz1c3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="l8e4-mbup wm-shadow"/><path class="i7hob057o"/><path class="pif1rxb3f wm-a"/><path class="wm-shine xzt5jp8vw"/><path class="d_skvxfys"/><path class="le9sz1c3z wm-a"/></g>`,
		"fallback": "withicons-retro:holly",
	});
}

export default Component;
