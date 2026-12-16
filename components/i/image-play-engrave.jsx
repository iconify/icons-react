import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/d740mbbyy.css';
import '../../css/g/gmwop_bul.css';
import '../../css/l/lz9pxnqli.css';
import '../../css/o/oo-y7iwpm.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/h/h97q2qb0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="d740mbbyy wm-k"/><path class="gmwop_bul wm-s"/><path class="lz9pxnqli wm-shadow"/><path class="oo-y7iwpm wm-k"/><path class="sy7kpcbuo wm-a"/><path class="h97q2qb0d wm-s"/></g>`,
		"fallback": "withicons:image-play-engrave",
	});
}

export default Component;
