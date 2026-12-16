import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bajvtfbek.css';
import '../../css/x/xw2odabpp.css';
import '../../css/j/jt7ltybwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bajvtfbek wm-k"/><path class="wm-k xw2odabpp"/><path class="jt7ltybwo wm-a"/></g>`,
		"fallback": "withicons:sliders-horizontal-sketch",
	});
}

export default Component;
