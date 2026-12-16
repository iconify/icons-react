import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qrnd_t7ve.css';
import '../../css/w/wd41e1boo.css';
import '../../css/l/l00otmbzz.css';
import '../../css/u/ugvjzw1vi.css';
import '../../css/q/q--ezrwxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="qrnd_t7ve wm-deco"/><path class="wd41e1boo wm-deco"/><path class="l00otmbzz wm-deco"/><path class="ugvjzw1vi wm-k"/><path class="q--ezrwxt wm-a"/></g>`,
		"fallback": "withicons:shoe-blueprint",
	});
}

export default Component;
