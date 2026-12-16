import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/f117elfmh.css';
import '../../css/h/h7fzcpb8p.css';
import '../../css/r/ru5gpnbcy.css';
import '../../css/z/z71awcovg.css';
import '../../css/r/r4r0azb7f.css';
import '../../css/x/xa5uagbuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="f117elfmh wm-k"/><path class="h7fzcpb8p wm-a"/><path class="ru5gpnbcy wm-s"/><path class="wm-k z71awcovg"/><path class="r4r0azb7f wm-a"/><path class="wm-s xa5uagbuz"/></g>`,
		"fallback": "withicons:heading-4-sketch",
	});
}

export default Component;
