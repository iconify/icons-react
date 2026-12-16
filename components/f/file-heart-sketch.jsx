import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zdpxkzbhy.css';
import '../../css/h/hl44c59gt.css';
import '../../css/c/clwa10b9i.css';
import '../../css/r/rax3dpgbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="zdpxkzbhy"/><path class="hl44c59gt wm-a"/><path class="clwa10b9i wm-k"/><path class="rax3dpgbf wm-a"/></g>`,
		"fallback": "withicons:file-heart-sketch",
	});
}

export default Component;
