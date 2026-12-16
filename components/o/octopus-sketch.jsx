import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pr0fyac6m.css';
import '../../css/r/rkfa1ab0h.css';
import '../../css/z/zkmnjkb3s.css';
import '../../css/t/tr_7rbcdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pr0fyac6m"/><path class="rkfa1ab0h wm-a"/><path class="wm-k zkmnjkb3s"/><path class="tr_7rbcdz wm-a"/></g>`,
		"fallback": "withicons:octopus-sketch",
	});
}

export default Component;
