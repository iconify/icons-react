import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hh745wkyo.css';
import '../../css/d/df3xwubco.css';
import '../../css/s/s9zfpkblt.css';
import '../../css/t/tug5nwbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hh745wkyo wm-k"/><path class="df3xwubco wm-a"/><path class="s9zfpkblt wm-k"/><path class="tug5nwbmc wm-a"/></g>`,
		"fallback": "withicons:person-walking-sketch",
	});
}

export default Component;
