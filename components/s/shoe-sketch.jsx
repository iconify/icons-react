import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/ralrf3zwf.css';
import '../../css/n/n3t6xqgwk.css';
import '../../css/x/xxc7kpb5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ralrf3zwf wm-a"/><path class="n3t6xqgwk wm-k"/><path class="wm-a xxc7kpb5g"/></g>`,
		"fallback": "withicons:shoe-sketch",
	});
}

export default Component;
