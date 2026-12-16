import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jbc13cctw.css';
import '../../css/m/mi7icob7y.css';
import '../../css/a/ad9gjac4j.css';
import '../../css/m/m6b3a6uli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jbc13cctw"/><path class="mi7icob7y wm-shine"/><path class="ad9gjac4j wm-k"/><path class="m6b3a6uli wm-a"/></g>`,
		"fallback": "withicons-kawaii:baseball",
	});
}

export default Component;
