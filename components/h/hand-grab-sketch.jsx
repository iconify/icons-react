import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k6tczmkgt.css';
import '../../css/s/snd9s_sri.css';
import '../../css/t/tonxkub3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="k6tczmkgt"/><path class="snd9s_sri"/><path class="tonxkub3i"/></g>`,
		"fallback": "withicons:hand-grab-sketch",
	});
}

export default Component;
