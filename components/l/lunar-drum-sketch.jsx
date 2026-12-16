import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/q7wgkkbxl.css';
import '../../css/g/gwtes_29k.css';
import '../../css/h/h1qebcczs.css';
import '../../css/n/nl7454b4x.css';
import '../../css/d/dq42ouqsp.css';
import '../../css/v/vaxw-u8yy.css';
import '../../css/k/k35i3mkqa.css';
import '../../css/a/ap4cieebn.css';
import '../../css/t/tcq04ybom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="q7wgkkbxl"/><path class="gwtes_29k wm-k"/><path class="h1qebcczs wm-k"/><circle class="nl7454b4x wm-s"/><circle class="dq42ouqsp wm-s"/><circle class="vaxw-u8yy wm-s"/><circle class="k35i3mkqa wm-s"/><circle class="ap4cieebn wm-s"/><path class="tcq04ybom wm-a"/></g>`,
		"fallback": "withicons:lunar-drum-sketch",
	});
}

export default Component;
