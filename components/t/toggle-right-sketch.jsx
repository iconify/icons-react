import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ii_sdkbbg.css';
import '../../css/v/vw-gcxbei.css';
import '../../css/t/tuj0n_duz.css';
import '../../css/s/syua4j-hn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ii_sdkbbg"/><path class="vw-gcxbei wm-k"/><path class="tuj0n_duz wm-a"/><path class="syua4j-hn wm-s"/></g>`,
		"fallback": "withicons:toggle-right-sketch",
	});
}

export default Component;
