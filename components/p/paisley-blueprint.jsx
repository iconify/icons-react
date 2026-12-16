import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/l3mr7743k.css';
import '../../css/p/p3mj7bcyu.css';
import '../../css/h/h9vgzdngn.css';
import '../../css/m/m7wwrdrsn.css';
import '../../css/a/auy0ddbjx.css';
import '../../css/i/i9iga2b8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="l3mr7743k wm-deco"/><path class="p3mj7bcyu wm-deco"/><path class="h9vgzdngn wm-k"/><path class="m7wwrdrsn wm-a"/><path class="auy0ddbjx wm-a"/><circle class="i9iga2b8e wm-a"/></g>`,
		"fallback": "withicons:paisley-blueprint",
	});
}

export default Component;
