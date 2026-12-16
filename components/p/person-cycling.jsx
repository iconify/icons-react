import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g47xj2byz.css';
import '../../css/n/nt2p8qbuy.css';
import '../../css/s/siwpi3bct.css';
import '../../css/g/gmlqsxcwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="g47xj2byz wm-k"/><path class="nt2p8qbuy wm-a"/><path class="siwpi3bct wm-k"/><path class="gmlqsxcwe"/></g>`,
		"fallback": "withicons-bauhaus:person-cycling",
	});
}

export default Component;
