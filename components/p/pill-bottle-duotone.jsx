import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gv5hwowpm.css';
import '../../css/p/pbku1cbmf.css';
import '../../css/w/wxnni2bny.css';
import '../../css/s/sw04oac7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gv5hwowpm"/><path class="pbku1cbmf"/><path class="wxnni2bny"/><path class="sw04oac7x"/><path class="pbku1cbmf"/></g>`,
		"fallback": "kineticons:pill-bottle-duotone",
	});
}

export default Component;
