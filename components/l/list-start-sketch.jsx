import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fiiiof4bl.css';
import '../../css/t/tbkk5gbrh.css';
import '../../css/x/xprxscc4w.css';
import '../../css/q/qdrhb6bah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fiiiof4bl wm-k"/><path class="tbkk5gbrh wm-a"/><path class="wm-k xprxscc4w"/><path class="qdrhb6bah wm-a"/></g>`,
		"fallback": "withicons:list-start-sketch",
	});
}

export default Component;
