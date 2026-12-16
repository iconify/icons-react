import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lzay7cbxk.css';
import '../../css/g/gs35kuler.css';
import '../../css/a/aw1fk0bal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="lzay7cbxk wm-k"/><path class="gs35kuler wm-k"/><path class="aw1fk0bal wm-a"/></g>`,
		"fallback": "withicons:hockey-sketch",
	});
}

export default Component;
