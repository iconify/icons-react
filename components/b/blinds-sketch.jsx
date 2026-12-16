import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/m29naxr8k.css';
import '../../css/u/umlmvc14u.css';
import '../../css/n/nljdzrb2k.css';
import '../../css/b/b9shslc2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="m29naxr8k wm-k"/><path class="umlmvc14u wm-a"/><path class="nljdzrb2k wm-k"/><path class="b9shslc2h wm-a"/></g>`,
		"fallback": "withicons:blinds-sketch",
	});
}

export default Component;
