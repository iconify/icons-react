import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/r4yz4kosa.css';
import '../../css/a/ahl-mibft.css';
import '../../css/x/xgn8g_bte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="r4yz4kosa wm-k"/><path class="ahl-mibft"/><path class="wm-s xgn8g_bte"/></g>`,
		"fallback": "withicons-bauhaus:umbrella-off",
	});
}

export default Component;
