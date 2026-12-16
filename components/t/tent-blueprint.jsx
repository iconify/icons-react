import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xx73ektwa.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/v/velw-zb0i.css';
import '../../css/i/iuxx7sbsv.css';
import '../../css/o/omch1-gik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xx73ektwa"/><path class="cf3uzcrzx wm-deco"/><path class="velw-zb0i wm-deco"/><path class="iuxx7sbsv wm-k"/><path class="omch1-gik wm-a"/></g>`,
		"fallback": "withicons:tent-blueprint",
	});
}

export default Component;
