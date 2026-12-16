import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lcnan_e-a.css';
import '../../css/s/s7zs_h7nm.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/g/gudh__bwr.css';
import '../../css/r/r5ilg8ukv.css';
import '../../css/u/u_av3yq2m.css';
import '../../css/u/ue6dv7b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="lcnan_e-a wm-deco"/><path class="s7zs_h7nm wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="gudh__bwr wm-k"/><path class="r5ilg8ukv wm-a"/><path class="u_av3yq2m wm-k"/><path class="ue6dv7b8d wm-a"/></g>`,
		"fallback": "withicons:messages-square-blueprint",
	});
}

export default Component;
